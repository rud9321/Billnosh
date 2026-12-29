# Billnosh architecture

[Documentation home](../README.md) | [Product](../product.md) |
[Decisions](decisions.md) | [Roadmap](../workflows/roadmap.md) |
[Product plan](../workflows/product-plan.md)

## Status

**Current:** a validated scaffold, not a running system. The web root is
empty, the API serves only health routes (F04), the worker exits
immediately, and only `core` and `db` contain code. There
is no schema, business API route, business logic, or security enforcement. Local
Compose provides PostgreSQL, Valkey, Mailpit, and optional observability.

## Target system

```text
 Staff / owner browser     Customer browser (QR)     Planned desktop / mobile
          \                       |                         /
           +--------------- https://app.example -----------+
                                  |
                               Caddy (TLS, single origin)
                     /api/*, /ws  |            everything else
                 +----------------+-----------------+
                 |                                  |
        Rust / Axum API  <---- typed client ---- Next.js web
        (apps/api)              (OpenAPI)        (apps/web)
                 |
        domain crates: rules, authorization, money
            |               |               |
       PostgreSQL 18     Valkey 9      apps/worker
       primary data    cache / pubsub  background jobs (PostgreSQL job table)
```

- **Same origin (D9):** one domain serves both; session cookies are
  first-party and CORS is not needed in production.
- **Server-authoritative:** the API derives the actor from the session and
  checks business/outlet scope on every request. The frontend's selected
  outlet is only UI context.
- **Real-time:** WebSockets notify authorized clients; the database is the
  record. Reconnecting clients re-fetch state.
- **Future clients:** Tauri and React Native are candidates, not selected
  runtimes. Reuse the authorized API and Rust-owned rules; approve local
  execution, device coverage and synchronization before choosing delivery.

## Repository map

| Location                      | Responsibility                                                                                       |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| `apps/web`                    | Next.js App Router: route groups, feature modules, client state, API integration.                    |
| `apps/api`                    | Axum composition: config, state, middleware, routes, errors, OpenAPI export.                         |
| `apps/worker`                 | Background jobs (PostgreSQL-backed queue).                                                           |
| `apps/desktop`, `apps/mobile` | Reserved.                                                                                            |
| `crates/*`                    | Rust domains; see [backend guide](../backend/README.md) for each crate and the dependency direction. |
| `packages/config`             | `@billnosh/config`: shared tsconfig presets.                                                         |
| `packages/api-client`         | `@billnosh/api-client`: OpenAPI document, generated types and typed client.                          |
| `packages/validation`         | Shared Zod schemas once a second consumer (desktop/mobile) needs them.                               |
| `database`                    | SQLx migrations, seeds, fixtures.                                                                    |
| `infrastructure`              | Prometheus/Grafana config used by Compose; reserved Docker, Caddy, logging, backup, deployment.      |
| `scripts`                     | `generate-api`; reserved dev, database, deployment helpers.                                          |
| `tests/e2e`                   | `@billnosh/e2e` Playwright package.                                                                  |
| `tests/integration`, `load`   | Reserved for cross-system and k6 load tests.                                                         |

## Technology and status

| Area          | Technology                                                                                 | Status                                          |
| ------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| Frontend      | Next.js 16, React 19, TypeScript 5.9, Tailwind 4, shadcn/ui, Radix UI, Lucide              | Tokens and primitives (F03); no screens.        |
| Frontend libs | Zustand, TanStack Query/Table, React Hook Form, Zod, Recharts, React Konva, date-fns       | Declared; integrate per approved module.        |
| Backend       | Rust 1.100 (edition 2024), Axum, Tokio, SQLx 0.9, Serde, Tower/tower-http, Tracing, Utoipa | In use by the API and `db` (F01, F02, F04).     |
| Backend libs  | rust_decimal, uuid (v7), time, thiserror, anyhow, argon2, fred (Valkey)                    | Pinned in workspace; not yet used.              |
| Data          | PostgreSQL 18, Valkey 9                                                                    | Local Compose; no schema.                       |
| Local tools   | Mailpit; Prometheus, Loki, Grafana (`observability` profile)                               | Local Compose.                                  |
| Quality       | Prettier, ESLint 9, rustfmt, Clippy, workspace lints, cargo-deny                           | Configured.                                     |
| Testing       | Vitest + React Testing Library, Playwright, `cargo test`                                   | Configured; no tests yet. k6 and Bruno planned. |
| CI            | GitHub Actions with path filters                                                           | Configured (`.github/workflows/ci.yml`).        |
| Future        | Caddy, Tauri + SQLite, React Native + Expo, SeaweedFS/Garage, GlitchTip                    | Not configured.                                 |

Prefer open-source dependencies and review each license before adoption.

## Design principles

1. Business and outlet scope are explicit in data, queries, and authorization.
2. Orders, bills, KOTs, and payments are separate; financial history is immutable.
3. Use transactions and idempotency for financial and consistency-sensitive work.
4. Organize by business capability; add crates or abstractions only for real needs.
5. Plan for inventory, desktop, mobile, and offline without building them early.
6. API and schema changes are reviewed and kept compatible once clients rely on them.
7. Keep organization menus, outlet overrides, and provider-channel mappings
   distinct; the Billnosh catalog remains the source of truth.
8. Link inventory consumption to invoice finalization through idempotent
   events, even for an unpaid invoice; KOT dispatch and payment are not
   separate deduction triggers.

## Extension and technical-debt review

Before each approved module, record its tenant/outlet boundaries, contract
compatibility, historical data, failure and recovery behavior, operational
risks, and unresolved dependencies. Add adapters or extension points only
when a concrete integration or approved need justifies them. Track outstanding
decisions and risks in the [pending checklist](../../PENDING_REQUIREMENTS.md)
and update the [decision register](decisions.md) for approved changes.

Multiple brands or departments, subscription entitlements, and tenant-specific
branding require product and authorization decisions; they are not established
as schema or extra tenancy levels. The current business-as-tenant model remains
in force until explicitly revised. No service extraction, plugin platform, or
feature-flag infrastructure is implied.
