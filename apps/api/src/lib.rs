pub mod config;
mod errors;
mod middleware;
pub mod openapi;
mod routes;
mod state;

use std::future::IntoFuture;

use axum::Router;
use billnosh_db::Database;
use tokio::net::TcpListener;
use tokio::sync::watch;
use tracing_subscriber::EnvFilter;

use crate::config::{Config, LogFormat};

const DEFAULT_LOG_FILTER: &str = "info";

pub fn init_tracing(format: LogFormat) {
    let filter =
        EnvFilter::try_from_default_env().unwrap_or_else(|_| EnvFilter::new(DEFAULT_LOG_FILTER));
    let builder = tracing_subscriber::fmt().with_env_filter(filter);
    match format {
        LogFormat::Json => builder.json().init(),
        LogFormat::Pretty => builder.pretty().init(),
    }
}

pub fn app(database: Database) -> Router {
    let (router, _) = openapi::router()
        .with_state(state::AppState { database })
        .split_for_parts();
    middleware::apply(
        router
            .fallback(errors::not_found)
            .method_not_allowed_fallback(errors::method_not_allowed),
    )
}

/// Serves until SIGINT/SIGTERM, then stops accepting connections and lets
/// in-flight requests finish within the configured grace period.
pub async fn serve(config: Config) -> anyhow::Result<()> {
    let listener = TcpListener::bind(config.addr).await?;
    tracing::info!(addr = %listener.local_addr()?, "billnosh api listening");
    let database = Database::connect_lazy(&config.database);

    let (stopping_tx, mut stopping_rx) = watch::channel(false);
    let server = axum::serve(listener, app(database.clone()))
        .with_graceful_shutdown(async move {
            shutdown_signal().await;
            tracing::info!("shutdown requested; draining in-flight requests");
            let _ = stopping_tx.send(true);
        })
        .into_future();

    let grace = config.shutdown_grace;
    let deadline = async move {
        if stopping_rx.wait_for(|stopping| *stopping).await.is_ok() {
            tokio::time::sleep(grace).await;
        } else {
            std::future::pending::<()>().await;
        }
    };

    tokio::select! {
        result = server => {
            result?;
            if tokio::time::timeout(grace, database.close()).await.is_err() {
                tracing::warn!("database pool did not close within the grace period");
            }
            tracing::info!("billnosh api stopped");
        }
        () = deadline => {
            tracing::warn!(grace_secs = grace.as_secs(), "shutdown grace period elapsed; aborting remaining requests");
        }
    }
    Ok(())
}

async fn shutdown_signal() {
    let ctrl_c = async {
        if let Err(error) = tokio::signal::ctrl_c().await {
            tracing::error!(%error, "failed to listen for ctrl-c");
            std::future::pending::<()>().await;
        }
    };

    #[cfg(unix)]
    let terminate = async {
        match tokio::signal::unix::signal(tokio::signal::unix::SignalKind::terminate()) {
            Ok(mut signal) => {
                signal.recv().await;
            }
            Err(error) => {
                tracing::error!(%error, "failed to listen for SIGTERM");
                std::future::pending::<()>().await;
            }
        }
    };

    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();

    tokio::select! {
        () = ctrl_c => {}
        () = terminate => {}
    }
}
