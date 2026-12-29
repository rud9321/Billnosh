# Billnosh developer onboarding

[Documentation home](../README.md) | [Workflow](README.md) |
[Product plan](product-plan.md) |
[Frontend](../frontend/README.md) | [Backend](../backend/README.md)

## 1. Install tools

| Tool             | Version                                | Notes                                                                                    |
| ---------------- | -------------------------------------- | ---------------------------------------------------------------------------------------- |
| Node.js          | 26 LTS (`.node-version`), minimum 20.9 | Use a version manager that reads `.node-version` (fnm, nvm-windows, volta).              |
| pnpm             | 10.32.1                                | `npm install --global pnpm@10.32.1`, or Corepack if available.                           |
| Rust             | 1.100.1                                | Install rustup; it reads `rust-toolchain.toml` and installs the pinned toolchain.        |
| MSVC build tools | Windows only                           | Needed to _build_ or _test_ Rust (linker). `cargo check`/`clippy` work without it.       |
| Docker + Compose | Recent                                 | Local services.                                                                          |
| SQLx CLI         | 0.9                                    | `cargo install sqlx-cli --no-default-features --features rustls,postgres` (when needed). |
| cargo-deny       | latest                                 | `cargo install cargo-deny` (license/advisory checks).                                    |

Frontend-only contributors can skip Rust and use the `:web` scripts.

## 2. Set up the workspace

```powershell
git clone <repository-url> billnosh   # or use the existing folder
cd billnosh
Copy-Item .env.example .env           # macOS/Linux: cp .env.example .env
# Edit .env: replace every "replace-with-..." value with a local-only secret.
pnpm install
docker compose up -d
docker compose ps                     # wait until postgres, valkey, mailpit are healthy
pnpm dev                              # http://localhost:3000 (root page is intentionally blank)
```

Optional: `docker compose --profile observability up -d` for Grafana on
http://localhost:3001. Mailpit's inbox is at http://localhost:8025.

## 3. Commands

| Command                                            | What it does today                                                                                                         |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                                         | Starts the web dev server only.                                                                                            |
| `pnpm dev:api`                                     | Starts the Rust API on `BILLNOSH_API_ADDR` (default `127.0.0.1:8080`). Needs `DATABASE_URL`; serves health routes only.    |
| `pnpm lint:web` / `typecheck:web` / `test:web`     | ESLint, TypeScript, Vitest (passes with no tests).                                                                         |
| `pnpm build:web`                                   | Production build of the web app.                                                                                           |
| `pnpm lint:rust`                                   | `cargo fmt --check` + Clippy with warnings denied.                                                                         |
| `pnpm typecheck:rust` / `test:rust` / `build:rust` | `cargo check`, `cargo test`, `cargo build`.                                                                                |
| `pnpm lint` / `typecheck` / `test` / `build`       | Web then Rust.                                                                                                             |
| `pnpm test:e2e`                                    | Playwright; first run `pnpm --filter @billnosh/e2e exec playwright install chromium`. Starts the dev server automatically. |
| `pnpm format` / `format:check`                     | Prettier (TS, JSON, YAML, Markdown). Rust: `cargo fmt --all`.                                                              |
| `pnpm db:migrate`                                  | SQLx migrations; needs SQLx CLI and `DATABASE_URL` in your shell. None exist yet.                                          |
| `pnpm generate:api`                                | Exports OpenAPI from Rust and regenerates TypeScript types; commit both outputs. Needs Rust.                               |
| `cargo deny check`                                 | Rust license/advisory/source policy.                                                                                       |

Use `pnpm --filter @billnosh/web <script>` to run a single package's script.

## 4. Things to know

- Compose reads `.env` for its own variables; it does not export them to your
  shell. Set `DATABASE_URL` yourself for SQLx. Rust code reads `DATABASE_URL`,
  `BILLNOSH_DB_MAX_CONNECTIONS` and `BILLNOSH_DB_ACQUIRE_TIMEOUT_SECS` from the
  shell too (see `.env.example`). `pnpm db:migrate` needs SQLx CLI; with
  `database/migrations` empty it has nothing to apply.
- If `POSTGRES_PORT` differs from 5432 (for example 5433 when another
  PostgreSQL already uses 5432), put the same port in `DATABASE_URL`. With
  Colima, run `colima start` before `docker compose up -d`.
- The API reads `BILLNOSH_API_ADDR`, `BILLNOSH_LOG_FORMAT` (`json`/`pretty`),
  `BILLNOSH_SHUTDOWN_GRACE_SECS` (1-300) and `RUST_LOG` from your shell; it
  does not load `.env`. An invalid value exits with code 2 and names the
  variable without printing its value. Every response carries `x-request-id`
  (a supplied header is kept, otherwise a UUIDv7). SIGINT/SIGTERM stops new
  connections and drains in-flight requests until the grace period ends.
  `DATABASE_URL` is required. On macOS or Linux, load `.env` into the shell
  with `set -a; . ./.env; set +a` before `pnpm dev:api`.
- Check the API at `/api/v1/health/live` and `/api/v1/health/ready`. During
  `pnpm dev`, Next.js forwards `/api/*` to `BILLNOSH_API_ORIGIN` (default
  `http://127.0.0.1:8080`), so `http://localhost:3000/api/v1/health/live`
  reaches the API. The web app still starts without the API.
- Editors should honor `.editorconfig`; Git normalizes line endings via
  `.gitattributes` (LF, except PowerShell/batch files).
- CI (`.github/workflows/ci.yml`) runs format, lint, typecheck, tests, and
  build for the web side, and fmt, Clippy, tests, and cargo-deny for Rust,
  only when those areas change. An `api-contract` job fails when the
  generated API files are out of date.
- Read [CONTRIBUTING.md](../../CONTRIBUTING.md) before your first change.
- Before planning product work, read the
  [product and implementation plan](product-plan.md); it records agreed
  decisions, open blockers, and the rule that a roadmap does not authorize
  implementation.
