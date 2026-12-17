use anyhow::{Context, Result, bail};
use std::env;
use std::net::SocketAddr;
use std::path::PathBuf;

#[derive(Debug, Clone)]
pub struct Config {
    pub listen_addr: SocketAddr,
    pub database_url: String,
    pub db_max_connections: u32,
    pub run_migrations: bool,
}

impl Config {
    pub fn from_env() -> Result<Self> {
        let host = env::var("API_HOST").unwrap_or_else(|_| "127.0.0.1".into());
        let port: u16 = env::var("API_PORT")
            .unwrap_or_else(|_| "8080".into())
            .parse()
            .context("API_PORT must be a valid u16")?;
        let listen_addr: SocketAddr = format!("{host}:{port}")
            .parse()
            .context("API_HOST/API_PORT do not form a valid listen address")?;

        let database_url =
            env::var("DATABASE_URL").context("DATABASE_URL is required for the API")?;
        let db_max_connections = env::var("DB_MAX_CONNECTIONS")
            .unwrap_or_else(|_| "10".into())
            .parse()
            .context("DB_MAX_CONNECTIONS must be a positive integer")?;
        if db_max_connections == 0 {
            bail!("DB_MAX_CONNECTIONS must be greater than zero");
        }

        let run_migrations = env::var("RUN_MIGRATIONS")
            .map(|value| matches!(value.to_ascii_lowercase().as_str(), "1" | "true" | "yes"))
            .unwrap_or(true);

        Ok(Self {
            listen_addr,
            database_url,
            db_max_connections,
            run_migrations,
        })
    }
}

/// Load `.env` from the current directory or repository root when present.
pub fn load_dotenv() {
    if dotenvy::dotenv().is_ok() {
        return;
    }

    // `cargo run -p billnosh-api` often starts from the workspace root already,
    // but keep a fallback for running from `apps/api`.
    let manifest_dir = PathBuf::from(env!("CARGO_MANIFEST_DIR"));
    let root_env = manifest_dir.join("../../.env");
    let _ = dotenvy::from_path(root_env);
}
