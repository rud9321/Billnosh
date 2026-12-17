use axum::Json;
use axum::extract::State;
use serde::Serialize;
use utoipa::ToSchema;

use crate::errors::ApiError;
use crate::state::AppState;

#[derive(Debug, Serialize, ToSchema)]
pub struct HealthResponse {
    pub status: &'static str,
    pub database: &'static str,
    pub version: &'static str,
}

#[utoipa::path(
    get,
    path = "/api/v1/health",
    tag = "system",
    responses(
        (status = 200, description = "API and database are healthy", body = HealthResponse),
        (status = 503, description = "API is up but database is unavailable")
    )
)]
pub async fn health(State(state): State<AppState>) -> Result<Json<HealthResponse>, ApiError> {
    billnosh_db::health_check(&state.db)
        .await
        .map_err(|error| ApiError::service_unavailable(error.to_string()))?;

    Ok(Json(HealthResponse {
        status: "ok",
        database: "up",
        version: env!("CARGO_PKG_VERSION"),
    }))
}
