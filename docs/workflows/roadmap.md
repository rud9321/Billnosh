# Billnosh development roadmap

[Documentation home](../README.md) | [Product requirements](../product.md) |
[Product and implementation plan](product-plan.md) |
[Contributor workflow](README.md)

**Status:** This roadmap is an ordered planning baseline, not authorization to
implement a stage. No business feature has been implemented. Each major module
requires requirements, wireframe, implementation, and review approval before
work begins or advances. Provisional person-day effort bands and assumptions
are in the [product plan](product-plan.md); they do not yet cover the expanded
capability targets and are not calendar commitments.

## Current checkpoint

The monorepo and tooling are scaffolded. The web app has no product screens;
API and worker binaries do not serve traffic; the database has no business
schema; and no authentication, authorization, orders, billing, menu, inventory,
or integrations are implemented.

## Stage 0 — Product definition and foundation

- [x] Establish the monorepo, Rust modular monolith, frontend structure, local
      services, and initial documentation.
- [x] Agree the direction for tenancy, multi-role access, menu inheritance and
      sharing, taxes, document correction rules, inventory consumption trigger,
      provider adapters, and device priorities; see the
      [decision register](../architecture/decisions.md).
- [ ] With approval: validate product scope against the restaurant capability
      baseline; confirm provider access; finalize MVP boundary, open decisions,
      user journeys, acceptance criteria, and wireframes.
- [ ] With approval: make the minimal API runnable, establish OpenAPI and
      migrations, set up the first design system, and verify independent
      frontend/backend development.

## Stage 1 — Platform provisioning and organization tenancy

Platform superadmin/authorized admin provisions an organization and initial
owner with temporary credentials that must be replaced at first sign-in. The
owner completes organization setup, chooses platform-default or organization
tax settings, and creates outlets. Define subscription and ownership
constraints. Outcome: organizations and outlets are correctly tenant-scoped
and platform administration is audited. CSV outlet import is a planned
capability; its formats and behavior need approval.

## Stage 2 — Employee management and authorization

Employee identities, invitations, activation/offboarding, organization and
outlet assignments, multiple roles at each scope, and permission enforcement.
Grants combine additively; organization policy restrictions win. Employees
switch only among assigned outlets. Attendance, shifts, leave, and payroll are
not in the current employee-management scope. Outcome: authorization and
tenant/outlet isolation are validated before operational modules are exposed.
CSV employee import is planned, subject to approved assignment and onboarding
rules.

## Stage 3 — Catalog and menu management

Build the typed, provider-neutral catalog: categories, products, descriptions,
variants, modifier groups/add-ons, prices, dietary/tax classification,
availability, media, inventory links, and menu shortcodes. Organizations
assign menus to all or selected outlets; inherited items update while outlet
products and explicit overrides remain. A menu marked shareable can be copied
by another organization as an independent copy. Customer-facing publication
is separate. Private-menu permissions remain open and must default to deny.
Outcome: one authoritative Billnosh catalog supports back-office and POS
screens without coupling core fields to a delivery provider.
Plan area-specific menus, bulk updates, menu-push progress and recovery, and
CSV menu import with item-matching suggestions. Exact behavior, mapping,
duplicate handling, and matching rules require an approved specification.

## Stage 4 — Restaurant layout and table QR

Floors, tables, seats, table QR tokens, table operations, and layout. Table QR
is the first target; seat/chair QR is optional later. Tokens identify an outlet
and table without exposing internal IDs and require approved expiry, rotation,
and abuse rules. Define table merging/transfers and concurrent access before
implementation.

## Stage 5 — POS, fast billing, taxes, discounts, and invoices

Build the specialized POS for desktop/touchscreen terminals and tablets, with
mobile-friendly owner/staff views and full cashier-on-phone later. Support
touch and keyboard operation, category/search/favorites, item shortcodes,
quantity entry, variants/add-ons, visible cart, availability, and fast order
entry. Include orders, tax snapshots, basic manual discounts, simple coupon
codes, payments, receipts, and restaurant POS bills. Organization maximum
discounts are hard outlet ceilings; organization coupons target all or selected
outlets; outlets can add stricter rules. Coupon channel scope and stacking
remain open.

Organization invoice templates/settings are inherited by outlets. Allow safe
pre-finalization edits; finalized invoices use audited correction/void records,
not silent edits. Design the order/KOT event contract for later inventory
consumption. Tax rules, invoice details, and discount tax treatment require
qualified review. Split bills, multi-terminal conflict handling, cash closing,
payment reconciliation, and receipt/printer recovery are implementation
targets whose detailed workflows remain open.

## Stage 6 — Kitchen operations and KOT/KDS

Kitchen stations, routing, KOT lifecycle, KDS, preparation states, printing,
and recoverable real-time updates. Allow safe pre-dispatch changes; dispatched
KOT changes are amendments. This stage establishes the confirmed/fired-to-KOT
event used by the later inventory stage. Outcome: duplicate KOT events do not
cause duplicate work or financial/stock effects. Define state transitions,
failed printing, rerouting, and recovery before implementation.

## Stage 7 — Customer QR ordering and takeaway

Publish customer-facing outlet menus separately from shareable organization
templates. QR ordering, takeaway, customer order tracking, and approved
customer-visible availability. Validate QR tokens against their outlet and
table. Seat-level QR and customer-specific restrictions require separate
approval.

## Stage 8 — Delivery platforms and channel menu publishing

Add a provider adapter framework, then Zomato, Swiggy, and other providers
individually when official API access and commercial agreements exist. Billnosh
remains the catalog source of truth; channel edits are surfaced for review.
Implement only provider-supported fields and actions, with validation,
external IDs, retry/idempotency behavior, sync history, incoming order
normalization, and reconciliation. Estimate each provider separately after
current contracts are verified. Plan acceptance, auto-acceptance, timeouts,
status mapping, retries, and failures according to supported provider contracts.

## Stage 9 — Reports and operational controls

Outlet and organization sales, tax, discounts/coupons, employee actions,
payments, product performance, channel sales, and reconciliation reports.
Every report enforces the requesting user's organization/outlet permissions.
Inventory reports expand with the inventory stages.
Historical external invoices are planned as read-only records included in
reports after billing and reporting rules are defined. Source access, migration
timing, reconciliation, exact report treatment, report catalogue, and
business-day closing remain open.

## Stage 10 — Desktop and offline readiness

Tauri, printing, SQLite, and offline workflows only after online order,
billing, and inventory rules are stable. Define conflict resolution, local
permissions, event idempotency, and reconciliation before implementation.
Packaging the web app alone is not offline support.

## Stage 11 — Full inventory and purchasing

Ingredients and units/conversions; recipes and yields; append-only stock
movements; purchasing, suppliers, goods receiving, returns, transfers,
central-kitchen requests/supply, stock counts, adjustments, wastage,
expiry/batches, low-stock alerts, forecasting, costing, and reports.
Integrate recipe-based theoretical consumption when an order item is
confirmed/fired to KOT, once and idempotently. Pre-preparation cancellation
uses a compensating movement; after preparation starts, record applicable
wastage. Bill settlement and reprints never deduct stock again. Define stock
reservation, negative-stock, costing, variance, multi-stage recipe/yield, and
stock-closing policies before work.

## Stage 12 — Mobile applications

React Native/Expo owner and staff workflows using the same authorized backend
contracts. Full cashier POS on phones is a later product decision; responsive
owner/staff views are planned earlier in the web experience.

## Stage 13 — Broader invoicing and accounting

Separately scope estimates/sales orders/delivery documents, sales and purchase
invoices, returns/credit/debit notes, customer/supplier balances, payment
reconciliation, and any accounting/filing integrations. This is distinct from
restaurant POS bills and requires accounting and jurisdictional review.

## Additional targets awaiting stage placement

Loyalty, campaigns, feedback, reservations, token management, self-service
kiosks, a customer ordering website, supplier-price comparison, invoice
extraction, and AI-assisted features are implementation targets. Their exact
requirements, dependencies, priority, and placement within or after the
existing stages are not yet approved. Record that placement before starting
each feature; do not assume inclusion in the MVP or change the current stage
sequence without approval.

## Standard stage exit

Finalize scope, actors, permissions, user journeys, open decisions, data/API
contracts, wireframes, and acceptance criteria; obtain approval; implement the
scoped module; validate with appropriate existing checks and report any
limitations; demonstrate it; update documentation; and obtain review before
the next major stage. Do not create test cases or test files until explicitly
requested. See the [product plan](product-plan.md) for agent instructions,
open decisions, and provisional effort estimates.
