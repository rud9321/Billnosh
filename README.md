# Billnosh

Billnosh is a multi-tenant restaurant management and POS SaaS. This
repository currently contains the **foundation only**: project structure,
pinned toolchains and dependencies, local infrastructure, CI, and
documentation. There are no business features, API endpoints, database
schemas, or production deployment yet.

Start with the [documentation guide](docs/README.md), then read
[CONTRIBUTING.md](CONTRIBUTING.md) before changing anything. Product scope,
agreed decisions, staged delivery, and AI-agent guidance are in the
[product and implementation plan](docs/workflows/product-plan.md) and
[roadmap](docs/workflows/roadmap.md).

## Repository layout

| Path                              | Purpose                                                                                       |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| `apps/web`                        | Next.js App Router frontend, organized by route groups and features.                          |
| `apps/api`                        | Rust/Axum modular-monolith entry point (health routes only today).                            |
| `apps/worker`                     | Rust background-job process (placeholder binary today).                                       |
| `apps/desktop`, `apps/mobile`     | Reserved for future Tauri and React Native/Expo apps.                                         |
| `crates/*`                        | Rust business domains (`billnosh-<domain>`); see the [backend guide](docs/backend/README.md). |
| `packages/config`                 | Shared TypeScript configuration presets (`@billnosh/config`).                                 |
| `packages/api-client`             | `@billnosh/api-client`: OpenAPI document, generated types and typed client.                   |
| `packages/validation`             | Reserved for shared Zod schemas.                                                              |
| `database`                        | SQLx migrations, seeds, and fixtures (none yet).                                              |
| `infrastructure`                  | Monitoring config used by Compose; reserved Docker, Caddy, logging, backup, deployment.       |
| `scripts`                         | API type generation and reserved dev/database/deployment helpers.                             |
| `tests/e2e`                       | Playwright end-to-end package (`@billnosh/e2e`).                                              |
| `tests/integration`, `tests/load` | Reserved for cross-system and load tests.                                                     |
| `docs`                            | Product, architecture, and developer documentation.                                           |
| `.github`                         | CI workflow, pull request template, CODEOWNERS template.                                      |

## Prerequisites

| Tool                    | Version                                                                   | Needed for                        |
| ----------------------- | ------------------------------------------------------------------------- | --------------------------------- |
| Node.js                 | 26 LTS (see `.node-version`; minimum 20.9)                                | Web, scripts                      |
| pnpm                    | 10.32.1 (pinned in `package.json`)                                        | JavaScript workspace              |
| Rust via rustup         | 1.100.1 (pinned in `rust-toolchain.toml`, auto-installed)                 | API, worker, crates               |
| Docker with Compose     | Recent Docker Desktop or Engine                                           | Local PostgreSQL, Valkey, Mailpit |
| SQLx CLI 0.9 (optional) | `cargo install sqlx-cli --no-default-features --features rustls,postgres` | Migrations, offline query data    |

On Windows, building (not just checking) Rust code needs the Visual Studio C++
build tools. Frontend-only contributors don't need Rust; use the `:web` scripts.

## Local setup

```powershell
Copy-Item .env.example .env
# Edit .env and replace every placeholder password with a local-only value.
pnpm install
docker compose up -d
pnpm dev
```

`docker compose up -d` starts PostgreSQL 18, Valkey 9, and Mailpit (email
testing UI on http://localhost:8025). Add `--profile observability` to also
start Prometheus, Loki, and Grafana. `pnpm dev` starts only the empty web app;
`pnpm dev:api` starts the Rust API (export `DATABASE_URL` first), which serves
health routes only. The worker is a
placeholder that exits immediately. Full details are in
[onboarding](docs/workflows/onboarding.md).

## Commands

| Command                                               | Purpose                                                                      |
| ----------------------------------------------------- | ---------------------------------------------------------------------------- |
| `pnpm dev`                                            | Start the web development server.                                            |
| `pnpm dev:api`                                        | Start the Rust API (health routes only); configuration is in `.env.example`. |
| `pnpm build` / `build:web` / `build:rust`             | Build everything, only the web workspace, or only the Rust workspace.        |
| `pnpm lint` / `lint:web` / `lint:rust`                | ESLint; `cargo fmt --check` and Clippy with warnings denied.                 |
| `pnpm typecheck` / `typecheck:web` / `typecheck:rust` | TypeScript; `cargo check`.                                                   |
| `pnpm test` / `test:web` / `test:rust`                | Vitest; `cargo test`. No feature tests exist yet.                            |
| `pnpm test:e2e`                                       | Playwright (run `pnpm --filter @billnosh/e2e exec playwright install` once). |
| `pnpm format` / `format:check`                        | Prettier for web, config, and docs. Use `cargo fmt --all` for Rust.          |
| `pnpm db:migrate`                                     | Run SQLx migrations (needs SQLx CLI and `DATABASE_URL`; none exist yet).     |
| `pnpm generate:api`                                   | Export OpenAPI from Rust and generate TypeScript types (needs Rust).         |
| `cargo deny check`                                    | Rust dependency license and advisory policy (`cargo install cargo-deny`).    |

## License

Proprietary. All rights reserved. See [LICENSE](LICENSE). Report security
issues as described in [SECURITY.md](SECURITY.md).
