use billnosh_db::Database;

#[derive(Clone, Debug)]
pub struct AppState {
    pub database: Database,
}
