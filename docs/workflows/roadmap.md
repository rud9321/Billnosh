# Billnosh development roadmap

[Documentation home](../README.md) | [Contributor workflow](README.md) |
[Product requirements](../product.md)

**Agreed:** This detailed Stage 0–12 sequence replaces the alternative
stage groupings in shared background material. It is a planning sequence, not
authorization to implement the next stage. Dependencies within a stage may
require refinement. Each stage requires review and approval before work moves
to the next major module.

## Current checkpoint

The foundation scaffold and tooling are in place; no product feature exists.
The web root renders nothing; the API and worker do not serve traffic; the
database has no business tables; and no OpenAPI contract exists. Formatting,
linting, unit/e2e test runners, cargo-deny, and CI are configured, and the
Rust workspace was validated in a `rust:1.100` container. Check the current
environment instead of assuming any of this remains true.

## Stage 0 — Foundation

- [x] Establish a monorepo, domain crates, frontend configuration with route
      groups, local Compose services, and documentation.
- [x] Agree the architecture direction recorded in the
      [decision register](../architecture/decisions.md): same-origin routing,
      Rust-owned auth, crate boundaries, money and ID conventions, OpenAPI
      pipeline, multi-business users, and the customer ordering URL.
- [x] Pin toolchains and dependencies; add Cargo lockfile, formatting,
      workspace lints, cargo-deny, Vitest, Playwright, and CI.
- [ ] When explicitly approved: a runnable minimal API with health endpoint,
      configuration, tracing, database pool, OpenAPI export, generated
      `@billnosh/api-client` package, frontend/API connection through a
      local same-origin proxy, first SQLx migration workflow, and a basic
      design system (shadcn/ui initialization and layouts per route group).
- [ ] Verify independent development, reproducible setup, health and failure
      behavior, automated checks, and handoff documentation.

The unchecked items are future Stage 0 work. A minimal running API would change
the current no-endpoint scaffold and requires approval.

## Stage 1 — Multi-tenant SaaS

Authentication; business registration and management; outlet management;
roles and permissions. Outcome: an authorized owner can access and manage the
business and its outlets, with tenant isolation tested. Design user-business
membership and tax/commercial constraints first.

## Stage 2 — Employee management

Invitations, employee profiles, outlet assignments, roles, and access control.
Outcome: authorized staff can access only their assigned scopes. Subscription
and audit details must be scheduled explicitly when their requirements are
approved; the broader brief mentions them but does not fix a single stage.

## Stage 3 — Menu management

Categories, products, variants, modifiers, pricing, taxes, availability, and
outlet-specific overrides. Outcome: an authorized business can manage a
central menu and permitted outlet variations.

## Stage 4 — Restaurant layout

Floors, tables, seats, arrangements, and QR codes. Outcome: authorized staff can
configure a restaurant layout and table identifiers with reviewed QR security.

## Stage 5 — POS and billing

Cart, orders, discounts, taxes, payments, receipts, and settlement. Outcome:
an approved online billing workflow with financial snapshots, transaction
boundaries, idempotency, and tests. Coordinate foundational order modeling
with Stage 6; do not assume all order sources are delivered here.

## Stage 6 — Kitchen operations

KOTs, KDS, kitchen stations, item states, and real-time updates. Outcome:
authorized kitchen and front-of-house clients can coordinate through
persisted, recoverable workflows.

## Stage 7 — Customer ordering

QR ordering, public menu, takeaway, and order tracking. Outcome: customers can
place and track supported orders with secure table/outlet association.

## Stage 8 — External delivery

Provider integrations, incoming order normalization, and supported
synchronization. Outcome: approved provider workflows work where commercial
access exists, with resilient failure and reconciliation handling.

## Stage 9 — Reports

Sales, payments, products, and outlet/business reporting. Outcome: authorized
reports reconcile with source transactions and respect tenant scope.

## Stage 10 — Desktop and offline

Tauri, SQLite, synchronization, and printing after the online billing workflow
is stable. Outcome: an explicitly defined offline workflow with recovery and
conflict behavior; packaging a website alone does not provide offline support.

## Stage 11 — Inventory

Ingredients, recipes, purchasing, suppliers, and stock movements. Outcome:
auditable stock changes and defined integration with restaurant operations.

## Stage 12 — Mobile

Owner, manager, and staff applications using React Native/Expo as the intended
direction. Outcome: supported mobile workflows using the same authorized
backend contracts; mobile UI remains separate.

## Standard stage exit

Finalize requirements and decisions; produce and approve relevant wireframes;
agree data changes and contracts; implement scoped backend and frontend work;
run appropriate security, functional, accessibility, and regression tests;
demonstrate the result; update documentation; obtain review before proceeding.
