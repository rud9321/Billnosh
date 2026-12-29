use std::env;
use std::net::SocketAddr;
use std::time::Duration;

use billnosh_db::{DbConfig, DbConfigError};

const DEFAULT_ADDR: &str = "127.0.0.1:8080";
const DEFAULT_SHUTDOWN_GRACE_SECS: u64 = 10;
const MAX_SHUTDOWN_GRACE_SECS: u64 = 300;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum LogFormat {
    Json,
    Pretty,
}

#[derive(Debug, Clone)]
pub struct Config {
    pub addr: SocketAddr,
    pub log_format: LogFormat,
    pub shutdown_grace: Duration,
    pub database: DbConfig,
}

/// Errors name the variable and the expected format but never echo the
/// supplied value, so misplaced secrets cannot reach the terminal or logs.
#[derive(Debug, thiserror::Error)]
pub enum ConfigError {
    #[error("{name} is not valid unicode")]
    NotUnicode { name: &'static str },
    #[error("{name} is invalid: expected {expected}")]
    Invalid {
        name: &'static str,
        expected: &'static str,
    },
    #[error(transparent)]
    Database(#[from] DbConfigError),
}

impl Config {
    pub fn from_env() -> Result<Self, ConfigError> {
        let addr = read("BILLNOSH_API_ADDR")?
            .as_deref()
            .unwrap_or(DEFAULT_ADDR)
            .parse()
            .map_err(|_| ConfigError::Invalid {
                name: "BILLNOSH_API_ADDR",
                expected: "an IP socket address such as 127.0.0.1:8080",
            })?;

        let log_format = match read("BILLNOSH_LOG_FORMAT")?.as_deref() {
            None | Some("json") => LogFormat::Json,
            Some("pretty") => LogFormat::Pretty,
            Some(_) => {
                return Err(ConfigError::Invalid {
                    name: "BILLNOSH_LOG_FORMAT",
                    expected: "json or pretty",
                });
            }
        };

        let shutdown_grace_secs = match read("BILLNOSH_SHUTDOWN_GRACE_SECS")? {
            None => DEFAULT_SHUTDOWN_GRACE_SECS,
            Some(value) => value
                .parse::<u64>()
                .ok()
                .filter(|secs| (1..=MAX_SHUTDOWN_GRACE_SECS).contains(secs))
                .ok_or(ConfigError::Invalid {
                    name: "BILLNOSH_SHUTDOWN_GRACE_SECS",
                    expected: "a whole number of seconds from 1 to 300",
                })?,
        };

        Ok(Self {
            addr,
            log_format,
            shutdown_grace: Duration::from_secs(shutdown_grace_secs),
            database: DbConfig::from_env()?,
        })
    }
}

fn read(name: &'static str) -> Result<Option<String>, ConfigError> {
    match env::var(name) {
        Ok(value) if value.trim().is_empty() => Ok(None),
        Ok(value) => Ok(Some(value.trim().to_owned())),
        Err(env::VarError::NotPresent) => Ok(None),
        Err(env::VarError::NotUnicode(_)) => Err(ConfigError::NotUnicode { name }),
    }
}
