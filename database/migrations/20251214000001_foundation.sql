-- Stage 0 foundation: establish the SQLx migration workflow.
-- Business schema is added in later approved stages.

CREATE TABLE IF NOT EXISTS app_meta (
    key text PRIMARY KEY,
    value text NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO app_meta (key, value)
VALUES ('bootstrap', 'stage0')
ON CONFLICT (key) DO NOTHING;
