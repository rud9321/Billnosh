use std::process::ExitCode;

use billnosh_api::config::Config;

#[tokio::main]
async fn main() -> ExitCode {
    let config = match Config::from_env() {
        Ok(config) => config,
        Err(error) => {
            eprintln!("billnosh-api: configuration error: {error}");
            return ExitCode::from(2);
        }
    };

    billnosh_api::init_tracing(config.log_format);

    match billnosh_api::serve(config).await {
        Ok(()) => ExitCode::SUCCESS,
        Err(error) => {
            tracing::error!(error = %error, "billnosh api failed");
            ExitCode::FAILURE
        }
    }
}
