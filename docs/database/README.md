# Billnosh database guide

[Documentation home](../README.md) | [Security](../security/README.md) |
[Backend](../backend/README.md) | [Decision register](../architecture/decisions.md)

## Current state

PostgreSQL 18 runs in local Compose with a persistent volume (mounted at
`/var/lib/postgresql`; PostgreSQL 18 stores data in `18/docker` beneath it)
and a health check. There is **no business schema, migration, seed, fixture,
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

Business -> catalog (categories, products, variants, modifiers)
Outlet   -> catalog overrides, floors, tables, seats, QR tokens, kitchen stations, staff
Outlet   -> orders -> items / modifiers / events
Order    -> kitchen tickets -> ticket items
Order    -> bills -> bill items; payments -> transactions; refunds
```

Cardinalities and foreign keys are decided per module. Orders, bills, KOTs,
and payments stay separate so split bills, partial payments, multiple kitchen
stations, and delivery sources work.

## Candidate entities by domain crate

| Crate                       | Candidate entities                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------- |
| `auth`                      | users, user_credentials, sessions                                                     |
| `tenancy`                   | businesses, business_members, outlets, outlet_members                                 |
| `permissions`               | roles, permissions, role_permissions, member_roles                                    |
| `catalog`                   | menu_categories, products, product_variants, product_modifiers, outlet_menu_overrides |
| `dining`                    | floors, restaurant_tables, table_seats, table_qr_tokens                               |
| `orders`                    | orders, order_items, order_item_modifiers, order_events                               |
| `kitchen`                   | kitchen_stations, kitchen_tickets, kitchen_ticket_items                               |
| `billing` / `payments`      | bills, bill_items, payments, payment_transactions, refunds                            |
| `subscriptions`             | subscription_plans, subscriptions, subscription_features                              |
| `audit`                     | audit_logs                                                                            |
| `db`                        | outbox_events, jobs                                                                   |
| future inventory (Stage 11) | ingredients, recipes, recipe_items, suppliers, purchase_orders, stock_movements       |

Create tables only with the module that needs them.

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
- Payment operations use idempotency keys and transactions.
- GST/invoice rules require qualified review before implementation.
- Inventory uses an append-only stock-movement ledger with correction entries.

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
