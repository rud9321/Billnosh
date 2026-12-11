# Billnosh decision register

[Documentation home](../README.md) | [Architecture](README.md)

Records what has been decided, what is proposed, and what is still open.
Agreed decisions are binding for new work; changing one requires a new entry.
This register is not approval to implement a feature.

## Agreed decisions

| #   | Topic                 | Decision                                                                                                                                                                                                                    |
| --- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Tenancy               | Business = tenant; a business has one or more outlets. Business and outlet are distinct authorization scopes.                                                                                                               |
| D2  | Memberships           | One user account may belong to multiple businesses, with roles per business and per outlet.                                                                                                                                 |
| D3  | Architecture          | Monorepo; Next.js frontend; Rust modular monolith API plus a separate worker process; no premature microservices.                                                                                                           |
| D4  | Ownership             | Rust enforces business rules, permissions, money, and order/payment state; the frontend owns presentation.                                                                                                                  |
| D5  | Deployment            | Central cloud SaaS first. Offline-capable desktop clients later.                                                                                                                                                            |
| D6  | Market                | India and GST first, designed so jurisdictions and tax rules can be extended. Exact rules need expert validation.                                                                                                           |
| D7  | Roadmap               | The Stage 0–12 sequence in [roadmap](../workflows/roadmap.md) is authoritative.                                                                                                                                             |
| D8  | License               | Billnosh source is proprietary (all rights reserved). Third-party dependencies must pass license review (`deny.toml` for Rust).                                                                                             |
| D9  | Same origin           | Web and API share one origin: Caddy routes `/api/*` and `/ws` to Rust and everything else to Next.js. Simplifies cookies and CSRF and avoids CORS in production.                                                            |
| D10 | Authentication        | Implemented in Rust: opaque session tokens in HttpOnly, Secure, SameSite cookies; hashed sessions stored in PostgreSQL (optionally cached in Valkey); Argon2id passwords. Better Auth is not used.                          |
| D11 | API contract          | Utoipa generates OpenAPI from Rust; the document is exported to `packages/api-client/openapi.json`; `pnpm generate:api` produces TypeScript types; CI will fail on drift.                                                   |
| D12 | Money                 | PostgreSQL `NUMERIC` with `rust_decimal`; never floating point. Serialize as strings in JSON. Bills store the rounding rule and tax snapshot used.                                                                          |
| D13 | Identifiers           | Time-ordered UUIDv7 (`uuidv7()` in PostgreSQL 18, `uuid` v7 in Rust).                                                                                                                                                       |
| D14 | Crate boundaries      | `menus`+`products` → `catalog`; `floors`+`tables` → `dining`; `businesses`+`outlets` → `tenancy`; added `audit` and `db`. One-directional dependencies (see backend guide).                                                 |
| D15 | Shared TS packages    | `api-contracts` and `shared-types` merged into `api-client`; shadcn/ui components stay in `apps/web` until a second consumer exists; `config` holds shared tsconfig presets.                                                |
| D16 | Frontend routing      | Route groups `(auth)`, `(platform)`, `(backoffice)`, `(pos)`, `(kitchen)`, `(public)` with separate layouts; URLs unchanged by groups.                                                                                      |
| D17 | Customer ordering URL | `/order/[businessSlug]/[outletSlug]`; the table is identified by a QR token, not by the URL path.                                                                                                                           |
| D18 | Background jobs       | PostgreSQL-backed job table using `FOR UPDATE SKIP LOCKED` (or `apalis`), processed by `apps/worker`. No external message broker.                                                                                           |
| D19 | Local services        | PostgreSQL 18, Valkey 9, Mailpit by default; Prometheus, Loki, Grafana under the `observability` Compose profile.                                                                                                           |
| D20 | Object storage        | When needed, an S3-compatible open-source store such as SeaweedFS or Garage; not MinIO (licensing and feature changes).                                                                                                     |
| D21 | Toolchains            | Rust pinned in `rust-toolchain.toml`; Node in `.node-version`; pnpm in `packageManager`. TypeScript stays below 6.1 until Next.js supports newer versions; ESLint stays on 9 until `eslint-config-next` plugins support 10. |

## Proposed, not yet approved

- A PostgreSQL transactional outbox for reliable event publication, with
  WebSockets as a notification channel rather than the system of record.
- PostgreSQL row-level security as defense in depth, using `SET LOCAL`
  tenant context inside transactions managed by `billnosh-db`.
- An immutable stock-movement ledger with correction entries for inventory.
- Whether the active business/outlet appears in back-office URLs (for
  example `/b/[businessId]/...`) or only in client context.

## Open decisions

Resolve and record before the corresponding module starts:

1. Session lifetime, MFA, credential recovery, CSRF token strategy.
2. Ownership transfer, invitations, platform-admin support access, role
   inheritance, and the exact permission matrix.
3. Subscription plans, limits, trials, and enforcement.
4. GST invoice rules: inclusive/exclusive tax, rounding (per line or per
   invoice), discounts, service charges, refunds, invoice numbering,
   retention. Requires qualified review.
5. Order, table, KOT, bill, and payment state machines; split bills, partial
   settlement, concurrency, retries, and cancellation.
6. API versioning, error envelope, pagination, concurrency control, rate
   limits, uploads, and WebSocket protocol.
7. QR token lifetime, rotation, table transfers, and abuse prevention.
8. Offline scope, conflicts, synchronization, printing, and reconciliation.
9. Hosting provider and region, availability, backup/restore objectives,
   retention, incident response, production secrets.
10. Accessibility level, languages, supported devices, performance budgets,
    and visual design system.
11. Delivery and payment providers, webhook contracts, and agreements.

Record each resolution with owner, date, rationale, and implications.
