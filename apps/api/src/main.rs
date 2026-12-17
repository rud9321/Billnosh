use std::env;
use std::path::PathBuf;

use anyhow::{Context, Result};
use billnosh_api::config::{self, Config};
use billnosh_api::openapi;
use billnosh_api::state::AppState;
use tokio::net::TcpListener;
use tracing_subscriber::EnvFilter;

#[tokio::main]
async fn main() -> Result<()> {
    config::load_dotenv();
    init_tracing();

    if let Some(output) = export_openapi_path_from_args() {
        return export_openapi(&output);
    }

    let cfg = Config::from_env()?;
    tracing::info!(%cfg.listen_addr, "starting Billnosh API");

    let pool = billnosh_db::connect(&cfg.database_url, cfg.db_max_connections)
        .await
        .context("failed to connect to PostgreSQL")?;

    if cfg.run_migrations {
        billnosh_db::migrate(&pool)
            .await
            .context("failed to run database migrations")?;
        tracing::info!("database migrations applied");
    }

    let state = AppState { db: pool };
    let app = billnosh_api::app(state);
    let listener = TcpListener::bind(cfg.listen_addr)
        .await
        .with_context(|| format!("failed to bind {}", cfg.listen_addr))?;

    tracing::info!(%cfg.listen_addr, "Billnosh API listening");
    axum::serve(listener, app)
        .with_graceful_shutdown(shutdown_signal())
        .await
        .context("API server error")?;

    Ok(())
}

fn init_tracing() {
    let filter = EnvFilter::try_from_default_env().unwrap_or_else(|_| EnvFilter::new("info"));
    tracing_subscriber::fmt()
        .with_env_filter(filter)
        .with_target(false)
        .compact()
        .init();
}

fn export_openapi_path_from_args() -> Option<PathBuf> {
    let mut args = env::args().skip(1);
    while let Some(arg) = args.next() {
        if arg == "--export-openapi" {
            return args.next().map(PathBuf::from);
        }
    }
    None
}

fn export_openapi(path: &PathBuf) -> Result<()> {
    let json = openapi::openapi_json().context("failed to serialize OpenAPI document")?;
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent)
            .with_context(|| format!("failed to create {}", parent.display()))?;
    }
    std::fs::write(path, format!("{json}\n"))
        .with_context(|| format!("failed to write {}", path.display()))?;
    tracing::info!(path = %path.display(), "wrote OpenAPI document");
    Ok(())
}

async fn shutdown_signal() {
    let ctrl_c = async {
        tokio::signal::ctrl_c()
            .await
            .expect("failed to install Ctrl+C handler");
    };

    #[cfg(unix)]
    let terminate = async {
        tokio::signal::unix::signal(tokio::signal::unix::SignalKind::terminate())
            .expect("failed to install signal handler")
            .recv()
            .await;
    };

    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();

    tokio::select! {
        () = ctrl_c => {},
        () = terminate => {},
    }

    tracing::info!("shutdown signal received");
}
