# Billnosh backend guide

[Documentation home](../README.md) | [Architecture](../architecture/README.md) |
[Database](../database/README.md) | [API](../api/README.md) |
[Security](../security/README.md)

## What exists today

`apps/api` listens on `API_HOST`/`API_PORT` (default `127.0.0.1:8080`), loads
config from the environment, connects through `billnosh-db`, runs SQLx
migrations, and serves `GET /api/v1/health`. OpenAPI export is available via
`--export-openapi`. `apps/worker` remains a placeholder. The workspace
(edition 2024, Rust 1.100.1 pinned in `rust-toolchain.toml`) has 20 members.

## Workspace conventions

- **Dependencies:** declare versions and features once in
  `[workspace.dependencies]` (root `Cargo.toml`); crates use
  `axum.workspace = true`. Internal crates are listed there too
  (`billnosh-core.workspace = true`). External entries are pinned before use,
  so the `unused_workspace_dependencies` cargo lint is allowed.
- **Lints:** every crate has `[lints] workspace = true`. `unsafe_code` is
  forbidden; `unwrap_used`, `todo`, and `dbg_macro` warn (and fail Clippy in
  CI). Use `expect` with a reason or proper errors instead of `unwrap`.
- **Errors:** `thiserror` for typed domain errors in crates; `anyhow` only in
  binaries. API errors map to an agreed envelope (open decision).
- **Licenses:** run `cargo deny check`; `deny.toml` allows only permissive
  licenses.

## Crates and responsibilities

| Crate           | Responsibility                                                              |
| --------------- | --------------------------------------------------------------------------- |
| `core`          | Shared primitives (IDs, money, time, pagination). No business rules.        |
| `db`            | Connection pool, tenant-scoped transactions, outbox and job-table plumbing. |
| `audit`         | Append-only audit log of important actions.                                 |
| `auth`          | Credentials, sessions, password hashing.                                    |
| `tenancy`       | Businesses, outlets, memberships, and the resolved tenant context.          |
| `permissions`   | Roles, permissions, and authorization checks per business and outlet.       |
| `employees`     | Staff profiles, invitations, and outlet assignments.                        |
| `subscriptions` | Plans, subscription state, and limits.                                      |
| `catalog`       | Menus, categories, products, variants, modifiers, prices, outlet overrides. |
| `dining`        | Floors, tables, seats, layout, table status, QR tokens.                     |
| `customers`     | Customer records for takeaway, delivery, and QR orders.                     |
| `orders`        | Orders from every source, items, modifiers, lifecycle, order events.        |
| `kitchen`       | Kitchen stations, KOTs, item preparation status.                            |
| `billing`       | Bills, discounts, GST and service-charge calculation, tax snapshots.        |
| `payments`      | Payment transactions, split/partial payments, refunds, provider adapters.   |
| `integrations`  | Delivery-platform adapters, webhook intake, order normalization.            |
| `notifications` | Email (Mailpit locally) and in-app notifications.                           |
| `reports`       | Read-only analytics queries. Never writes business data.                    |

Future crates (`inventory`, `purchasing`, `suppliers`) are added at Stage 11.

### Dependency direction

Crates may only depend on crates in an earlier layer. Rust forbids cycles, so
plan boundaries before code needs them.

```text
1. core
2. db, audit
3. auth, tenancy, permissions
4. employees, subscriptions, catalog, dining, customers
5. orders
6. kitchen, billing
7. payments, integrations, notifications
8. reports (read-only, may read any earlier layer)
apps/api and apps/worker compose all of the above.
```

When a lower layer must react to a higher one (for example, kitchen status
updating an order), publish a domain event through the outbox instead of
adding a reverse dependency.

## Layering inside a crate

Larger domains (`tenancy`, `catalog`, `dining`, `orders`, `kitchen`, `billing`,
`payments`, and similar) reserve:

- `domain/`: entities, value objects, events, `errors.rs`; pure logic, no I/O.
- `application/`: commands, queries, services, use cases.
- `infrastructure/`: repositories, database access, event handlers.

`core`, `db`, and `audit` are deliberately flat. `reports` has only
`application/queries` and `infrastructure/database`. These folders are not
yet wired into `lib.rs`; add modules only when they get real code. API
handlers validate input, resolve the authorized tenant context, call a use
case, and map the result to the OpenAPI contract.

## Implementation requirements

- Resolve the actor and tenant context in middleware; pass it explicitly into
  every use case and repository call that touches tenant data.
- Use transactions for consistency; preserve price and tax snapshots on bills.
- Make payment and external operations idempotent and reconcilable.
- Use `tracing` with JSON output (`tracing-subscriber`); never log secrets,
  card data, or unnecessary personal data. Propagate request IDs (`tower-http`).
- Background work goes through the PostgreSQL job table processed by
  `apps/worker`, with retries and idempotent handlers.
- Test domain logic with unit tests and database code with `#[sqlx::test]`
  against a real PostgreSQL; include tenant-isolation and concurrency cases.

## Starting an approved module

Read the [roadmap](../workflows/roadmap.md), [product](../product.md), and
[decisions](../architecture/decisions.md). Agree actors, permissions, crate
ownership, schema changes, API contract, errors, audit needs, and tests.
Implement only the approved scope, update docs, demonstrate, and get review.
