# Billnosh database guide

[Documentation home](../README.md) | [Security](../security/README.md) |
[Backend](../backend/README.md) | [Decision register](../architecture/decisions.md) |
[Product plan](../workflows/product-plan.md)

## Current state

PostgreSQL 18 runs in local Compose with a persistent volume (mounted at
`/var/lib/postgresql`; PostgreSQL 18 stores data in `18/docker` beneath it)
and a health check. `billnosh-db` (F02) provides a lazily connecting SQLx pool
configured by `DATABASE_URL`, `BILLNOSH_DB_MAX_CONNECTIONS` (1-100, default 10)
and `BILLNOSH_DB_ACQUIRE_TIMEOUT_SECS` (1-60, default 5), a bounded `ping` and
transactions that roll back on drop; errors never include the connection
string. `billnosh-core` provides `Id` (UUIDv7 only), `Money` (exact decimal, JSON
string) and UTC `Timestamp` helpers. There is **no business schema, migration, seed, fixture,
tenant policy, or backup automation**. `database/migrations`, `seeds`, and
`fixtures` are empty. SQLite is a future offline target only.

## Conventions (agreed)

| Topic        | Convention                                                                                                                          |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Primary keys | `uuid` columns defaulting to `uuidv7()` (time-ordered, PostgreSQL 18 built-in); `uuid` crate `v7` in Rust.                          |
| Money        | `NUMERIC(p, s)` in PostgreSQL, `rust_decimal::Decimal` in Rust, serialized as strings in JSON. Never `float`/`double`.              |
| Timestamps   | `timestamptz`, stored in UTC; `time` crate in Rust. Outlet time zone stored on the outlet.                                          |
| Tenancy      | Tenant-owned rows carry `business_id`; outlet-scoped rows also carry `outlet_id`. Global identity rows (users) do not.              |
| Naming       | `snake_case`, plural table names, `<entity>_id` foreign keys.                                                                       |
| Migrations   | SQLx migrations in `database/migrations`, forward-only once applied anywhere shared.                                                |
| Query checks | Compile-time-checked `sqlx::query!` macros; commit `.sqlx/` from `cargo sqlx prepare --workspace` so CI builds with `SQLX_OFFLINE`. |

## Conceptual model (proposed, not a schema)

```text
Platform
  -> Business (tenant) -> Outlets
  -> Users -> business memberships (many businesses per user) -> outlet assignments
  -> Roles / permissions -> scoped grants

Business -> catalog (menus, categories, products, variants, modifier groups)
Menu -> outlet assignments -> inherited items / outlet-local items / overrides
Menu -> shareable template copy (independent destination ownership)
Catalog -> channel mappings (provider IDs, prices, availability, sync state)
Outlet   -> catalog overrides, floors, tables, seats, QR tokens, kitchen stations, staff
Outlet   -> orders -> items / modifiers / events
Order    -> kitchen tickets -> ticket items
Order    -> bills -> bill items; payments -> transactions; refunds
Finalized invoice line -> recipe consumption -> append-only stock movements
Business -> inventory locations (outlets / central kitchens) -> transfers
```

Cardinalities and foreign keys are decided per module. Orders, bills, KOTs,
and payments stay separate so split bills, partial payments, multiple kitchen
stations, and delivery sources work.

## Candidate entities by domain crate

| Crate                        | Candidate entities                                                                                                                                                     |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auth`                       | users, user_credentials, sessions                                                                                                                                      |
| `tenancy`                    | businesses, business_members, outlets, outlet_members                                                                                                                  |
| `permissions`                | roles, permissions, role_permissions, member_roles                                                                                                                     |
| `catalog`                    | menus, outlet menu assignments, categories, products, variants, modifier groups/options, outlet overrides                                                              |
| `dining`                     | floors, restaurant_tables, table_seats, table_qr_tokens                                                                                                                |
| `orders`                     | orders, order_items, order_item_modifiers, order_events                                                                                                                |
| `kitchen`                    | kitchen_stations, kitchen_tickets, kitchen_ticket_items                                                                                                                |
| `billing` / `payments`       | bills, bill items, tax/price snapshots, correction records, payments, transactions, refunds                                                                            |
| `subscriptions`              | subscription_plans, subscriptions, subscription_features                                                                                                               |
| `audit`                      | audit_logs                                                                                                                                                             |
| `db`                         | outbox_events, jobs                                                                                                                                                    |
| future inventory (Stage 11)  | ingredients, units/conversions, recipes, recipe components, suppliers, purchase orders, receipts, stock movements, locations, transfers, counts, waste, batches/expiry |
| future accounting (Stage 13) | sales/purchase documents, credit/debit notes, customer/supplier balances, payment reconciliation                                                                       |

Create tables only with the module that needs them.

This is a conceptual map, not an approved schema. Names above are examples;
do not create tables from this document without module-specific modeling and
approval. In particular, keep serving size, recipe ingredient quantity, stock
quantity/availability, and order-line quantity as distinct concepts.

## Integrity and tenancy requirements

- Every query on tenant data filters by the resolved business (and outlet)
  from the server-side tenant context, never from unchecked client input.
- Use composite foreign keys (for example `(business_id, outlet_id)`) where
  they prevent cross-tenant references.
- Row-level security is proposed as defense in depth: `billnosh-db` would set
  `SET LOCAL app.business_id = ...` inside each transaction so pooled
  connections never leak context. Not configured yet.
- Bills keep historical prices, tax rates, discounts, and the rounding rule
  used, so later menu or tax changes never rewrite settled history.
- Platform tax defaults are versioned. New organizations can choose the
  current default or configure their own; later platform updates do not
  silently mutate existing organizations. Outlet overrides require explicit
  organization-owner enablement.
- Payment operations use idempotency keys and transactions.
- GST/invoice rules require qualified review before implementation.
- Inventory uses an append-only stock-movement ledger with compensating
  entries, not silent historical edits. Recipe consumption is tied to invoice
  finalization, even when unpaid, and is idempotent. KOT dispatch, payment,
  and reprinting are not separate deduction triggers. Cancellation, wastage,
  void, refund, and correction treatment remains open.
- Organization menu updates propagate to inherited outlet items; local
  products and explicit overrides are preserved. Cross-organization
  shareable-menu imports create independent copies. Private-menu access is
  unapproved and must default to deny.
- Provider-specific menu identifiers, supported fields, and synchronization
  state must not be conflated with canonical Billnosh catalog records.
- Planned historical invoice imports preserve available source identifiers,
  amounts and provenance as read-only history for reports. Do not silently
  invent missing amounts or create new invoice, payment, or stock events;
  duplicate detection and reconciliation rules remain open.

## Working with migrations

```powershell
cargo install sqlx-cli --no-default-features --features rustls,postgres
$env:DATABASE_URL = "postgres://billnosh:<your-local-password>@localhost:5432/billnosh"
sqlx migrate add -r <descriptive_name> --source database/migrations
pnpm db:migrate
cargo sqlx prepare --workspace   # after changing checked queries; commit .sqlx/
```

Compose reads `.env` but does not set variables in your shell, so set
`DATABASE_URL` yourself. Seeds and fixtures must be synthetic. Production
backups, restore drills, and retention are still to be designed.
