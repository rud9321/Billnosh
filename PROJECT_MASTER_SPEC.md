# Billnosh Project Master Specification

This is the condensed, authoritative summary of Billnosh. Detailed
requirements, architecture, and the roadmap live in the
[documentation guide](docs/README.md). This file does not authorize
implementation of any stage; every stage needs explicit approval.

## Product

Billnosh is a multi-tenant restaurant operations and POS SaaS. A **business**
(the tenant) owns one or more **outlets**; each outlet runs its own menu
overrides, floors, tables, staff, orders, kitchen, billing, and reports. A
user may belong to several businesses with separate roles in each. The first
market is India with GST, designed so tax rules and jurisdictions can change.
The pilot targets central cloud SaaS with offline-capable core POS, full
cashier functionality on phones, and desktop, POS terminal, and tablet
support. Device-specific implementation and offline guarantees remain to be
defined. See [product requirements](docs/product.md).
The [product and implementation plan](docs/workflows/product-plan.md) records
the agreed organization/outlet hierarchy, employee scope, menu sharing and
channel strategy, POS speed/device requirements, tax/discount/coupon policies,
invoice/KOT correction rules, inventory integration, data imports, and open
decisions. Billnosh will use its own implementation and design.

## Non-negotiable architecture rules

1. Monorepo: Next.js frontend, Rust modular monolith API, separate Rust worker.
   No microservices without a recorded decision.
2. Rust owns business rules, authorization, money, and order/payment state.
   The frontend owns presentation only and never talks to PostgreSQL.
3. Every backend operation enforces business and outlet scope. A selected
   outlet or client-supplied ID is never proof of permission.
4. Orders, bills, kitchen tickets (KOTs), and payments are separate entities.
5. Money is exact (PostgreSQL `NUMERIC` with `rust_decimal`); financial
   records keep historical price and tax snapshots.
6. Web and API are served from one origin (Caddy routes `/api` and `/ws` to
   Rust); auth uses Rust-owned sessions in HttpOnly cookies.
7. OpenAPI generated from Rust is the only API contract; TypeScript types are
   generated from it, never hand-written duplicates.
8. Domain crates depend in one direction (see the
   [backend guide](docs/backend/README.md)); reports only read.
9. Organization menus inherit to assigned outlets while preserving local
   items/overrides. Public cross-organization menus are independent copies;
   private-menu permissions are not yet approved.
10. Billnosh is the catalog source of truth for future delivery integrations.
    Provider-specific fields and external edits are reviewed through adapters.
11. Recipe consumption is tied to invoice finalization, even if unpaid, once
    and idempotently; KOT dispatch, payment and reprints are not separate
    deduction triggers. Correction and wastage handling remains open.

## Current foundation

| Area           | State                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| Web            | Next.js 16, React 19, TypeScript 5.9, Tailwind 4, shadcn/ui config; route groups; no screens.          |
| Rust           | Edition 2024, Rust 1.100.1, 20 workspace members; dependencies pinned centrally, not yet used.         |
| Data           | PostgreSQL 18, Valkey 9 in local Compose; no schema.                                                   |
| Tooling        | Prettier, ESLint, rustfmt, Clippy, workspace lints, Vitest, Playwright, cargo-deny, GitHub Actions CI. |
| Infrastructure | Mailpit; opt-in Prometheus/Loki/Grafana profile. No production deployment.                             |

## Delivery

Development follows the planned [Stage 0–13 roadmap](docs/workflows/roadmap.md).
For every module: finalize requirements, wireframes and UI approval, agree
data and API contracts, implement, validate tenant isolation and financial
behavior as applicable with permitted checks, demonstrate, document, and
obtain review before moving on. Unit-test development is deferred; do not
create test cases or test files unless explicitly requested. Report coverage
and verification limitations.
Decisions and open questions are tracked in the
[decision register](docs/architecture/decisions.md).
