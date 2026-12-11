# Billnosh deployment and operations

[Documentation home](../README.md) | [Onboarding](../workflows/onboarding.md) |
[Security](../security/README.md) | [Decisions](../architecture/decisions.md)

## Local services (current)

`docker-compose.yml` is for local development only. All ports bind to
`127.0.0.1`; all services use named volumes.

| Service    | Image                     | Default port(s)            | Profile         | Health check                                                 |
| ---------- | ------------------------- | -------------------------- | --------------- | ------------------------------------------------------------ |
| postgres   | `postgres:18-alpine`      | 5432                       | default         | `pg_isready`                                                 |
| valkey     | `valkey/valkey:9-alpine`  | 6379                       | default         | `valkey-cli ping`                                            |
| mailpit    | `axllent/mailpit:v1.35`   | 1025 (SMTP), 8025 (web UI) | default         | `mailpit readyz`                                             |
| prometheus | `prom/prometheus:v3.17.0` | 9090                       | `observability` | `/-/healthy`                                                 |
| loki       | `grafana/loki:3.7.11`     | 3100                       | `observability` | none (distroless image); check `http://localhost:3100/ready` |
| grafana    | `grafana/grafana:13.4.0`  | 3001                       | `observability` | `/api/health`                                                |

```powershell
docker compose up -d                              # postgres, valkey, mailpit
docker compose --profile observability up -d      # plus prometheus, loki, grafana
docker compose ps
docker compose logs postgres
docker compose stop                               # keeps data
docker compose down -v                            # DELETES all local data
```

Ports and credentials come from `.env` (copy `.env.example`). Grafana logs in
with `GRAFANA_ADMIN_USER` / `GRAFANA_ADMIN_PASSWORD` and has Prometheus and Loki
datasources provisioned from `infrastructure/monitoring/grafana/provisioning`.
Prometheus scrapes only itself until the API exposes metrics
(`infrastructure/monitoring/prometheus/prometheus.yml`).

**PostgreSQL 18 note:** the volume is mounted at `/var/lib/postgresql` (not
`.../data`). A volume created by an older PostgreSQL major version must be
dumped and restored, not reused.

## Infrastructure directories

| Directory                   | Contents                                                               |
| --------------------------- | ---------------------------------------------------------------------- |
| `infrastructure/monitoring` | Prometheus config and Grafana provisioning (in use locally).           |
| `infrastructure/docker`     | Future Dockerfiles for web, API, worker.                               |
| `infrastructure/caddy`      | Future Caddyfile: TLS, `/api` and `/ws` to Rust, rest to Next.js (D9). |
| `infrastructure/logging`    | Future log shipping to Loki.                                           |
| `infrastructure/backup`     | Future backup, restore, and verification procedures.                   |
| `infrastructure/deployment` | Future deployment configuration and runbooks.                          |

## Production direction (not configured)

Central cloud SaaS (D5) on Ubuntu Server with Docker, Caddy as the
single-origin reverse proxy, managed or self-hosted PostgreSQL with off-site
encrypted backups, Valkey with authentication, S3-compatible object storage
such as SeaweedFS or Garage when needed (D20), and Prometheus/Loki/Grafana plus
GlitchTip for monitoring and errors. Hosting provider, region, availability,
and recovery objectives are open decisions.

## Before production approval

TLS and ingress, secrets, least privilege, migration rollout and rollback,
backup encryption and restore drills, retention, RPO/RTO, alerting, audit-log
protection, incident response, capacity planning, and release procedures.
A healthy local Compose stack does not mean production readiness.
