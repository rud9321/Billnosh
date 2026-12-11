# Billnosh testing strategy

[Documentation home](../README.md) | [Roadmap](roadmap.md) |
[Security](../security/README.md)

## Current state

Test runners are configured but no product tests exist yet:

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

## Mandatory high-risk cases

1. Tenant and outlet isolation: ID substitution, unassigned outlets, users in
   several businesses, reports, exports, jobs, WebSocket subscriptions, role
   changes.
2. Money: exact decimals, discounts, GST configuration, rounding rule, price
   and tax snapshots, refunds, reconciliation (rules approved by an expert).
3. Concurrency: simultaneous edits to orders and bills, duplicate payment
   requests and webhooks, rollback on partial failure.
4. State machines: valid and invalid transitions for orders, KOTs, bills, and
   payments, including cancellation and partial fulfillment.
5. QR tokens: scope, expiry/rotation, table transfer, abuse.
6. Integrations: provider failure, delayed or duplicate webhooks, retries.
7. Future offline: conflicts, duplicate operations, sync and reconciliation.

Add regression tests for every fixed defect.
