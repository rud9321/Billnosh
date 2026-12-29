# Billnosh backend guide

[Documentation home](../README.md) | [Architecture](../architecture/README.md) |
[Database](../database/README.md) | [API](../api/README.md) |
[Security](../security/README.md) |
[Product plan](../workflows/product-plan.md)

## What exists today

`apps/api` (F01) validates `BILLNOSH_*` configuration, binds an Axum listener,
assigns and propagates `x-request-id`, logs request spans (path only, no query
or headers) as JSON or pretty output, and drains in-flight requests on
SIGINT/SIGTERM within a bounded grace period. F04 adds the lazy `billnosh-db`
pool, Utoipa-annotated health routes and the common error envelope.
`apps/worker` still prints a message and exits. There is no job processor or
business handler. The
workspace (edition 2024, Rust 1.100.1 pinned in `rust-toolchain.toml`) has 20
members and passes `cargo fmt`, `cargo check`, `cargo clippy -D warnings`,
and `cargo test`. `Cargo.lock` is committed.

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

| Crate           | Responsibility                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `core`          | Shared primitives (IDs, money, time, pagination). No business rules.                                                                 |
| `db`            | Connection pool, tenant-scoped transactions and job-table plumbing; outbox only if approved.                                         |
| `audit`         | Append-only audit log of important actions.                                                                                          |
| `auth`          | Credentials, sessions, password hashing.                                                                                             |
| `tenancy`       | Platform-provisioned businesses, outlets, memberships, and resolved tenant context.                                                  |
| `permissions`   | Roles, permissions, and checks per business/outlet; additive grants constrained by organization policy.                              |
| `employees`     | POS employee profiles, secure onboarding, invitations, assignments, activation, and offboarding.                                     |
| `subscriptions` | Plans, subscription state, and limits.                                                                                               |
| `catalog`       | Typed catalog, organization menus, outlet assignment/inheritance, local overrides, variants, modifiers, shortcodes, and pricing.     |
| `dining`        | Floors, tables, seats, layout, table status, QR tokens.                                                                              |
| `customers`     | Customer records for takeaway, delivery, and QR orders.                                                                              |
| `orders`        | Orders from every source, items, modifiers, lifecycle, order events.                                                                 |
| `kitchen`       | Kitchen stations, KOTs, item preparation status.                                                                                     |
| `billing`       | POS bills, tax/discount/coupon calculation, organization document settings, immutable tax/price snapshots, and correction workflows. |
| `payments`      | Payment transactions, split/partial payments, refunds, provider adapters.                                                            |
| `integrations`  | Provider-specific menu mappings/publishing, delivery adapters, webhooks, order normalization, retries, and reconciliation.           |
| `notifications` | Email (Mailpit locally) and in-app notifications.                                                                                    |
| `reports`       | Read-only analytics queries. Never writes business data.                                                                             |

Future crates (`inventory`, and as scope requires `purchasing`/`suppliers`) are
planned for Stage 11. Do not create empty crates before their approved module
work. The invoice-finalization event contract must be designed earlier so recipe
consumption can be integrated without reversing crate dependencies.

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
7. inventory (future; consumes catalog and finalized-invoice events without a reverse
   dependency)
8. payments, integrations, notifications
9. reports (read-only, may read any earlier layer)
apps/api and apps/worker compose all of the above.
```

When a lower layer must react to a higher one (for example, kitchen status
updating an order), coordinate through application composition or an agreed
domain event instead of adding a reverse dependency. A transactional outbox
is proposed, not selected; durable delivery and retry semantics must be
agreed before consumers rely on them.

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
- Keep organization menu inheritance and outlet overrides explicit in the
  domain. Cross-organization imports are independent copies; private menu
  authorization is not approved and must default to deny.
- Keep channel-specific fields and external IDs in integration mappings.
  Billnosh remains the catalog source of truth; channel edits require review
  before adoption.
- Inventory consumption is triggered once at invoice finalization, even when
  unpaid. Use idempotent event handling; KOT dispatch, payment, and reprints
  never trigger another deduction. Define cancellation, wastage, void, refund,
  and correction treatment before implementation.
- Finalized invoices are corrected/voided through explicit audited records;
  dispatched KOT changes are amendments rather than silent mutation.
- Make payment and external operations idempotent and reconcilable.
- Use `tracing` with JSON output (`tracing-subscriber`); never log secrets,
  card data, or unnecessary personal data. Propagate request IDs (`tower-http`).
- Background work goes through the PostgreSQL job table processed by
  `apps/worker`, with retries and idempotent handlers.
- Validate approved behavior with appropriate existing checks. Do not add test
  cases or test files until explicitly requested.

## Starting an approved module

Read the [roadmap](../workflows/roadmap.md), [product](../product.md),
[product plan](../workflows/product-plan.md), and
[decisions](../architecture/decisions.md). Agree actors, permissions, crate
ownership, schema changes, API contract, errors, audit needs, and validation.
Implement only the approved scope, update docs, demonstrate, and get review.
