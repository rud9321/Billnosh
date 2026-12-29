//! PostgreSQL pool and transaction lifecycle. No tables, tenant context or job
//! plumbing yet; those arrive with the modules that need them.

use std::env;
use std::fmt;
use std::str::FromStr;
use std::time::Duration;

use sqlx::postgres::{PgConnectOptions, PgPoolOptions};
use sqlx::{PgPool, Postgres, Transaction};

const DEFAULT_MAX_CONNECTIONS: u32 = 10;
const DEFAULT_ACQUIRE_TIMEOUT_SECS: u64 = 5;
const MAX_CONNECTIONS_LIMIT: u32 = 100;
const MAX_ACQUIRE_TIMEOUT_SECS: u64 = 60;

/// Errors never carry the connection string, which contains the password.
#[derive(Debug, thiserror::Error)]
pub enum DbConfigError {
    #[error("DATABASE_URL is not set")]
    MissingUrl,
    #[error("{name} is not valid unicode")]
    NotUnicode { name: &'static str },
    #[error("DATABASE_URL is invalid: expected a postgres:// connection URL")]
    InvalidUrl,
    #[error("{name} is invalid: expected {expected}")]
    Invalid {
        name: &'static str,
        expected: &'static str,
    },
}

#[derive(Debug, thiserror::Error)]
pub enum DbError {
    /// The database could not be reached or did not answer in time. Callers
    /// may retry; the pool reconnects on the next acquisition.
    #[error("database is unavailable")]
    Unavailable(#[source] sqlx::Error),
    #[error("database operation failed")]
    Query(#[source] sqlx::Error),
}

#[derive(Clone)]
pub struct DbConfig {
    options: PgConnectOptions,
    max_connections: u32,
    acquire_timeout: Duration,
}

impl fmt::Debug for DbConfig {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.debug_struct("DbConfig")
            .field("max_connections", &self.max_connections)
            .field("acquire_timeout", &self.acquire_timeout)
            .finish_non_exhaustive()
    }
}

impl DbConfig {
    /// Reads `DATABASE_URL` (required), `BILLNOSH_DB_MAX_CONNECTIONS`
    /// (1-100, default 10) and `BILLNOSH_DB_ACQUIRE_TIMEOUT_SECS`
    /// (1-60, default 5).
    pub fn from_env() -> Result<Self, DbConfigError> {
        let url = read("DATABASE_URL")?.ok_or(DbConfigError::MissingUrl)?;
        let options = PgConnectOptions::from_str(&url).map_err(|_| DbConfigError::InvalidUrl)?;

        let max_connections = match read("BILLNOSH_DB_MAX_CONNECTIONS")? {
            None => DEFAULT_MAX_CONNECTIONS,
            Some(value) => value
                .parse::<u32>()
                .ok()
                .filter(|n| (1..=MAX_CONNECTIONS_LIMIT).contains(n))
                .ok_or(DbConfigError::Invalid {
                    name: "BILLNOSH_DB_MAX_CONNECTIONS",
                    expected: "a whole number from 1 to 100",
                })?,
        };

        let acquire_secs = match read("BILLNOSH_DB_ACQUIRE_TIMEOUT_SECS")? {
            None => DEFAULT_ACQUIRE_TIMEOUT_SECS,
            Some(value) => value
                .parse::<u64>()
                .ok()
                .filter(|n| (1..=MAX_ACQUIRE_TIMEOUT_SECS).contains(n))
                .ok_or(DbConfigError::Invalid {
                    name: "BILLNOSH_DB_ACQUIRE_TIMEOUT_SECS",
                    expected: "a whole number of seconds from 1 to 60",
                })?,
        };

        Ok(Self {
            options,
            max_connections,
            acquire_timeout: Duration::from_secs(acquire_secs),
        })
    }
}

fn read(name: &'static str) -> Result<Option<String>, DbConfigError> {
    match env::var(name) {
        Ok(value) if value.trim().is_empty() => Ok(None),
        Ok(value) => Ok(Some(value.trim().to_owned())),
        Err(env::VarError::NotPresent) => Ok(None),
        Err(env::VarError::NotUnicode(_)) => Err(DbConfigError::NotUnicode { name }),
    }
}

#[derive(Clone, Debug)]
pub struct Database {
    pool: PgPool,
}

impl Database {
    /// Builds the pool without connecting, so a process can start (and report
    /// liveness) while PostgreSQL is down. Connections are opened on demand
    /// and re-opened after an outage; use [`Database::ping`] for readiness.
    pub fn connect_lazy(config: &DbConfig) -> Self {
        let pool = PgPoolOptions::new()
            .max_connections(config.max_connections)
            .acquire_timeout(config.acquire_timeout)
            .connect_lazy_with(config.options.clone());
        Self { pool }
    }

    pub fn pool(&self) -> &PgPool {
        &self.pool
    }

    /// Round-trips `SELECT 1`, bounded by the acquire timeout.
    pub async fn ping(&self) -> Result<(), DbError> {
        sqlx::query("SELECT 1")
            .execute(&self.pool)
            .await
            .map(|_| ())
            .map_err(classify)
    }

    /// Starts a transaction. Dropping it without `commit` rolls it back.
    pub async fn begin(&self) -> Result<Transaction<'static, Postgres>, DbError> {
        self.pool.begin().await.map_err(classify)
    }

    /// Waits for in-use connections to be returned, then closes the pool.
    pub async fn close(&self) {
        self.pool.close().await;
    }
}

fn classify(error: sqlx::Error) -> DbError {
    match error {
        sqlx::Error::Io(_)
        | sqlx::Error::Tls(_)
        | sqlx::Error::PoolTimedOut
        | sqlx::Error::PoolClosed
        | sqlx::Error::WorkerCrashed => {
            tracing::warn!("database unavailable");
            DbError::Unavailable(error)
        }
        other => DbError::Query(other),
    }
}
