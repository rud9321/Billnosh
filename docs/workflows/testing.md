# Billnosh testing strategy

[Documentation home](../README.md) | [Roadmap](roadmap.md) |
[Security](../security/README.md) |
[Product plan](product-plan.md)

## Current state

Test runners are configured but no product tests exist yet:
Do not create test cases or test files until the user explicitly requests them.
Skip unit-test development for now. The coverage areas below are future
guidance, not authorization to add or modify tests.
Use relevant existing non-unit checks and manual verification where
appropriate; report what was verified and any remaining risk. Do not treat
manual verification or an empty suite as equivalent to automated coverage.

| Layer      | Tool                                       | Location / command                                                                   |
| ---------- | ------------------------------------------ | ------------------------------------------------------------------------------------ |
| Web unit   | Vitest + React Testing Library + jsdom     | `apps/web/src/**/*.test.{ts,tsx}`; `pnpm test:web` (passes when no tests exist)      |
| End-to-end | Playwright (Chromium project)              | `tests/e2e/specs/`; `pnpm test:e2e`                                                  |
| Rust       | `cargo test`, `#[sqlx::test]` for database | Unit tests beside code; integration tests in each crate's `tests/`; `pnpm test:rust` |
| Load       | k6 (planned)                               | `tests/load/`                                                                        |
| API manual | Bruno (planned)                            | Collections to be added with the first endpoints                                     |

A passing empty suite is not evidence of coverage.

## What each layer covers

- **Rust unit:** domain rules, state transitions, money and tax calculations.
- **Rust database integration:** constraints, transactions, migrations,
  tenant scope, concurrency. `#[sqlx::test]` creates an isolated database per
  test from the local PostgreSQL (needs `DATABASE_URL`).
- **API/contract:** authentication, authorization, validation, errors,
  idempotency, and OpenAPI drift (CI will regenerate and compare).
- **Web unit:** components, hooks, form schemas, formatting helpers.
- **End-to-end:** approved critical journeys, accessibility, responsive and
  touch behavior, loading/error/recovery states.
- **Real-time and worker:** duplicates, retries, reconnects, revoked access.
- **Load and operations:** capacity, latency, backup/restore against targets.

Use only synthetic data in tests and fixtures.

## Future high-risk coverage

1. Tenant and outlet isolation: ID substitution, unassigned outlets, users in
   several businesses, reports, exports, jobs, WebSocket subscriptions, role
   changes, superadmin actions, and public/private menu sharing/imports.
2. Money: exact decimals, discounts, GST configuration, rounding rule, price
   and tax snapshots, refunds, reconciliation (rules approved by an expert).
3. Concurrency: simultaneous edits to orders and bills, duplicate payment
   requests and webhooks, rollback on partial failure.
4. State machines: valid and invalid transitions for orders, KOTs, bills, and
   payments, including cancellation and partial fulfillment.
5. QR tokens: scope, expiry/rotation, table transfer, abuse.
6. Integrations: provider failure, delayed or duplicate webhooks, retries.
7. Inventory: duplicate invoice-finalization events, recipe-version changes,
   variant/add-on quantities, approved cancellation and wastage rules, transfers,
   count adjustments, unit conversions, expiry/batches, and reconciliation
   with POS sales.
8. Menu inheritance and publishing: organization changes update inherited
   items but preserve local items/overrides; public imports are independent;
   private menus deny cross-organization reads; provider updates do not
   silently overwrite Billnosh catalog data.
9. POS usability: shortcodes do not collide or resolve to disabled/wrong
   outlet items; quantity/variant/add-on flows work with keyboard, touch,
   terminal, and tablet layouts.
10. Offline: conflicts, duplicate operations, sync and reconciliation.

When the user requests tests, consider focused regression coverage for defects.
