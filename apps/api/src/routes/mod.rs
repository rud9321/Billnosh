mod health;

use utoipa_axum::router::OpenApiRouter;

use crate::state::AppState;

pub fn v1() -> OpenApiRouter<AppState> {
    OpenApiRouter::new().merge(health::router())
}
