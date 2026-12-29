use utoipa::OpenApi;
use utoipa_axum::router::OpenApiRouter;

use crate::errors::{ErrorBody, ErrorResponse};
use crate::routes;
use crate::state::AppState;

#[derive(OpenApi)]
#[openapi(
    info(title = "Billnosh API", version = "1.0.0"),
    components(schemas(ErrorResponse, ErrorBody)),
    tags((name = "health", description = "Service liveness and readiness"))
)]
struct ApiDoc;

/// Single source for both the mounted routes and the OpenAPI document.
pub fn router() -> OpenApiRouter<AppState> {
    OpenApiRouter::with_openapi(ApiDoc::openapi()).nest("/api/v1", routes::v1())
}

/// Builds the OpenAPI document without state or a listener.
pub fn document() -> utoipa::openapi::OpenApi {
    router().into_openapi()
}
