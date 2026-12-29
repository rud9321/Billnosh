use time::{OffsetDateTime, UtcOffset};

/// Instants are stored and passed as UTC (`timestamptz`). Outlet-local
/// display uses the outlet time zone, applied only at the edges.
pub type Timestamp = OffsetDateTime;

pub fn now_utc() -> Timestamp {
    OffsetDateTime::now_utc()
}

pub fn to_utc(value: Timestamp) -> Timestamp {
    value.to_offset(UtcOffset::UTC)
}
