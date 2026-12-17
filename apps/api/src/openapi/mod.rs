use utoipa::OpenApi;

use crate::routes::health::HealthResponse;

#[derive(OpenApi)]
#[openapi(
    info(
        title = "Billnosh API",
        version = "0.1.0",
        description = "Billnosh restaurant operations API. Stage 0 exposes system health only."
    ),
    paths(crate::routes::health::health),
    components(schemas(HealthResponse)),
    tags((name = "system", description = "Operational endpoints"))
)]
pub struct ApiDoc;

/// Serialize the OpenAPI document to pretty JSON.
pub fn openapi_json() -> Result<String, serde_json::Error> {
    serde_json::to_string_pretty(&ApiDoc::openapi())
}
