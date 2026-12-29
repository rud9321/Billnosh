use std::time::Duration;

use axum::Json;
use axum::extract::State;
use axum::http::{HeaderValue, StatusCode, header};
use axum::response::{IntoResponse, Response};
use serde::Serialize;
use utoipa::ToSchema;
use utoipa_axum::router::OpenApiRouter;
use utoipa_axum::routes;

use crate::state::AppState;

/// Upper bound for the whole readiness probe, including a stalled query.
const READINESS_TIMEOUT: Duration = Duration::from_secs(3);

#[derive(Debug, Clone, Copy, Serialize, ToSchema)]
#[serde(rename_all = "snake_case")]
pub enum HealthStatus {
    Ok,
    Unavailable,
}

#[derive(Debug, Serialize, ToSchema)]
pub struct LivenessResponse {
    pub status: HealthStatus,
}

#[derive(Debug, Serialize, ToSchema)]
pub struct ReadinessResponse {
    pub status: HealthStatus,
    pub checks: ReadinessChecks,
}

#[derive(Debug, Serialize, ToSchema)]
pub struct ReadinessChecks {
    pub database: HealthStatus,
}

pub fn router() -> OpenApiRouter<AppState> {
    OpenApiRouter::new()
        .routes(routes!(live))
        .routes(routes!(ready))
}

/// Reports that the API process is running, independent of its dependencies.
#[utoipa::path(
    get,
    path = "/health/live",
    tag = "health",
    operation_id = "getLiveness",
    responses((status = 200, description = "Process is running", body = LivenessResponse))
)]
async fn live() -> Response {
    no_store(
        StatusCode::OK,
        LivenessResponse {
            status: HealthStatus::Ok,
        },
    )
}

/// Reports whether every required dependency is available.
#[utoipa::path(
    get,
    path = "/health/ready",
    tag = "health",
    operation_id = "getReadiness",
    responses(
        (status = 200, description = "All required dependencies are available", body = ReadinessResponse),
        (status = 503, description = "A required dependency is unavailable", body = ReadinessResponse)
    )
)]
async fn ready(State(state): State<AppState>) -> Response {
    let database_up = match tokio::time::timeout(READINESS_TIMEOUT, state.database.ping()).await {
        Ok(Ok(())) => true,
        Ok(Err(error)) => {
            tracing::warn!(%error, "readiness check failed");
            false
        }
        Err(_) => {
            tracing::warn!("readiness check timed out");
            false
        }
    };

    let (code, status) = if database_up {
        (StatusCode::OK, HealthStatus::Ok)
    } else {
        (StatusCode::SERVICE_UNAVAILABLE, HealthStatus::Unavailable)
    };

    no_store(
        code,
        ReadinessResponse {
            status,
            checks: ReadinessChecks { database: status },
        },
    )
}

fn no_store(status: StatusCode, body: impl Serialize) -> Response {
    (
        status,
        [(header::CACHE_CONTROL, HeaderValue::from_static("no-store"))],
        Json(body),
    )
        .into_response()
}
