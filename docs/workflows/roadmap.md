# Billnosh development roadmap

[Documentation home](../README.md) | [Product requirements](../product.md) |
[Product and implementation plan](product-plan.md) |
[Contributor workflow](README.md)

**Status:** This roadmap is an ordered planning baseline, not authorization to
implement a stage. No business feature has been implemented. Each major module
requires requirements, wireframe, implementation, and review approval before
work begins or advances. The [delivery forecast](product-plan.md#delivery-forecast)
models the expanded scope; it is not a calendar commitment.

## Current checkpoint

The monorepo and tooling are scaffolded. The web app has no product screens;
API and worker binaries do not serve traffic; the database has no business
schema; and no authentication, authorization, orders, billing, menu, inventory,
or integrations are implemented.

The pilot target now includes all discussed restaurant types and order
channels, full discussed inventory, printing, phone POS, and offline core
POS. The ledger retains the existing sequence and proposes dependencies
within it. Resolve its open gates before scheduling the pilot.
Imports are to be considered at the last stage, with final inclusion and
timing still to be decided.

The [detailed development plan](product-plan.md#proposed-detailed-development-plan)
maps proposed work, dependencies, and exit outcomes to these stages. It is
planning only and does not change the stage order or authorize development.
For assignment use the [execution ledger](#execution-ledger), the
[readiness audit](../../PENDING_REQUIREMENTS.md#execution-readiness-audit)
and the [capacity model](product-plan.md#delivery-forecast).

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
and platform administration is audited. CSV outlet import is planned for later
consideration; its timing, formats and behavior need approval.

## Stage 2 — Employee management and authorization

Employee identities, invitations, activation/offboarding, organization and
outlet assignments, multiple roles at each scope, and permission enforcement.
Grants combine additively; organization policy restrictions win. Employees
switch only among assigned outlets. Attendance, shifts, leave, and payroll are
not in the current employee-management scope. Outcome: authorization and
tenant/outlet isolation are validated before operational modules are exposed.
CSV employee import is planned for later consideration, subject to approved
timing, assignment and onboarding rules.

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
CSV menu import with item-matching suggestions for later consideration. Exact
timing, behavior, mapping, duplicate handling, and matching rules require an
approved specification.

## Stage 4 — Restaurant layout and table QR

Floors, tables, seats, table QR tokens, table operations, and layout. Table QR
is the first target; seat/chair QR is optional later. Tokens identify an outlet
and table without exposing internal IDs and require approved expiry, rotation,
and abuse rules. Define table merging/transfers and concurrent access before
implementation.

## Stage 5 — POS, fast billing, taxes, discounts, and invoices

Build the specialized POS for desktop/touchscreen terminals, tablets, and
phones, including full cashier workflows. Support
touch and keyboard operation, category/search/favorites, item shortcodes,
quantity entry, variants/add-ons, visible cart, availability, and fast order
entry. Include orders, tax snapshots, basic manual discounts, simple coupon
codes, payments, receipts, and restaurant POS bills. Organization maximum
discounts are hard outlet ceilings; organization coupons target all or selected
outlets; outlets can add stricter rules. Coupon channel scope and stacking
remain open.

Organization invoice templates/settings are inherited by outlets. Allow safe
pre-finalization edits; finalized invoices use audited correction/void records,
not silent edits. Design the invoice-finalization event contract for later
inventory consumption. Tax rules, invoice details, and discount tax treatment require
qualified review. Split bills, multi-terminal conflict handling, cash closing,
payment reconciliation, and receipt/printer recovery are implementation
targets whose detailed workflows remain open.

## Stage 6 — Kitchen operations and KOT/KDS

Kitchen stations, routing, KOT lifecycle, KDS, preparation states, printing,
and recoverable real-time updates. Allow safe pre-dispatch changes; dispatched
KOT changes are amendments. KOT dispatch does not trigger inventory
consumption. Outcome: duplicate KOT events do not cause duplicate work.
Define state transitions, failed printing, rerouting, and recovery before
implementation.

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
Historical external invoices, if migrated, are planned as read-only records
included in reports. Consider migration at the last stage; source access,
timing, inclusion, reconciliation, exact report treatment, report catalogue,
and business-day closing remain open.

## Stage 10 — Desktop and offline readiness

Offline core POS is a pilot target for menus, orders, KOTs, invoices, cash,
and printing. Define supported devices, local storage, invoice and inventory
rules, conflict resolution, local permissions, event idempotency, and
reconciliation before implementation. Decide whether Tauri/SQLite is suitable
for each device; packaging a web app alone is not offline support. Review the
dependency on Stage 11 before committing to an implementation sequence.

## Stage 11 — Full inventory and purchasing

Ingredients and units/conversions; recipes and yields; append-only stock
movements; purchasing, suppliers, goods receiving, returns, transfers,
central-kitchen requests/supply, stock counts, adjustments, wastage,
expiry/batches, low-stock alerts, forecasting, costing, and reports.
Integrate recipe-based theoretical consumption at invoice finalization, even
if unpaid, once and idempotently. KOT dispatch, payment and reprints never
cause another deduction. Define treatment of preparation/cancellation before
invoicing, wastage, invoice voids, refunds, corrections, split bills, stock
reservation, negative-stock, costing, variance, multi-stage recipe/yield, and
stock-closing policies before work.

## Stage 12 — Mobile applications

Full cashier POS on phones is a pilot target alongside owner and staff
workflows. Decide browser versus native delivery, supported devices, offline
behavior, and sequencing; any app must use the same authorized backend
contracts and approved business rules.

## Stage 13 — Broader invoicing and accounting

Separately scope estimates/sales orders/delivery documents, sales and purchase
invoices, returns/credit/debit notes, customer/supplier balances, payment
reconciliation, and any accounting/filing integrations. This is distinct from
restaurant POS bills and requires accounting and jurisdictional review.

## Additional targets awaiting stage placement

Loyalty, campaigns, feedback, reservations, token management, self-service
kiosks, supplier-price comparison, invoice extraction, and AI-assisted
features are implementation targets. A customer ordering website is among
the discussed order channels targeted for the pilot. The exact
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

## Execution ledger

**D44 applies throughout this roadmap.** An input requiring design or review
does not necessarily require the business owner. Decide routine details and
ordinary sequencing within authorized scope independently. Use the
[owner approval queue](../../PENDING_REQUIREMENTS.md#owner-approval-queue)
only for material trade-offs. The wave order below models delivery and
integration gates, not a requirement to stop independent work while waiting.
Preserve actual prerequisites and D7 stage boundaries.

23 December 2026. **Proposed work, not started.** This refines D7, not a
replacement stage order. One row is one assignable feature; its ID prefix is
the epic. Read the epic heading as its objective and its last column across
all rows as its exit criteria. `R` numbers reference sections of the
[requirements checklist](../../PENDING_REQUIREMENTS.md); `D` numbers reference
the [register](../architecture/decisions.md). Read the corresponding stage
above and [operational flow](restaurant-operations.md) with each row.
Use the [audit gates](../../PENDING_REQUIREMENTS.md#execution-readiness-audit)
before assignment. References include open options, not blanket approval.

**Dependency rule:** work through one epic at a time in printed order.
Within that epic finish wave a before b, b before c, and so on. Task IDs
are stable identifiers, not sort keys (I06 precedes I03). Rows in the same wave
can proceed independently against agreed contracts; serial integration of
shared files is mandatory. This conservative schedule includes review gates,
not just code dependencies. Explicit IDs in rows identify reuse, not extra
work. A reference explicitly deferred to a later row is a handoff, not a
prerequisite. P0 = modeled foundation/pilot path, P1 = proposed commercial gate,
P2 = later product, P3 = conditional last-stage review. Effort is remaining
engineering person-days (PD), not elapsed days. Priority does not approve
optional behavior within a row. No row grants permission.

### Current handoff

As of 29 December 2026, F01-F05 are implemented and awaiting review; no other
ledger task has started. F01-F03 have no earlier implementation dependencies, but
each needs its own approved inputs. F04 waits for wave a, F05 for F04.
Do not assign a whole epic from a single task approval.

For each future change record `ID | date | status | approval reference |
evidence or blocker | reviewer` below the affected epic. Use **Proposed**
unless explicitly approved, **Blocked** for missing inputs, **Approved**
only with an identifiable decision, **In progress** for actual work and
**Implemented** for delivered changes. Use **Accepted** only after the
documented review. A released version needs separate rollout evidence.
Accept a wave only when its required outcomes are met. Record any approved
scope change in the register and revise affected estimates before rescheduling.

### Assignment contract

For D41-D43 read the [policy handoff](product-plan.md#commercial-financial-and-compliance-policies).
The ledger retains the earlier PD estimates pending re-estimation. Include
the approved field version in B05/B07 and L03/L05; map statutory exports in
H04. Apply D42 grants in E01 and reconcile financial exceptions in R02/R03.
S03/S04 must use the assigned custom terms and trial conversion policy.

Each row inherits these technical subtasks and limits where applicable:

1. Read [PRD](../../PRD.md), [Cursor rules](../../CURSOR_RULES.md),
   [contributor workflow](README.md), [architecture](../architecture/README.md)
   and [roles](../security/roles-and-permissions.md). Inspect the named owner
   in the [backend map](../backend/README.md), its manifest, `src/lib.rs`,
   existing consumers and predecessor changes. Lower layers never import
   higher or peer layers; API/worker compose their results. Future domain
   names are responsibilities, not claims that files exist.
2. The middle column specifies persistence and Rust commands/queries, not
   final schema or route names. Follow [database](../database/README.md):
   new forward SQLx migrations only for required durable records, UUIDv7,
   UTC plus outlet zone, scoped keys, exact decimal strings, transactional
   changes, explicit retry identity and conflicts, checked query metadata.
   No write migrations for read views alone. Preserve historical snapshots.
3. For exposed actions use [API conventions](../api/README.md): wire in
   `apps/api`, resolve actor and scope, validate permission and inputs in
   Rust, return typed errors and current state, audit sensitive actions,
   export Utoipa and regenerate `packages/api-client`. F04 establishes
   the first annotated route; F05 completes generation and drift checks
   before Stage 0 exits. Follow
   [security](../security/README.md) also for jobs, sockets and integrations.
   No endpoint for internal-only work. No implicit external service.
4. Right column names the user surface or technical artifact and observable
   completion condition. Inspect corresponding `apps/web/src/features` and
   route group in the [frontend guide](../frontend/README.md); use approved
   wireframes, generated types, Query for remote data, Zustand for UI only,
   keyboard/touch access and loading, empty, denied, failure and recovery
   states. No new UI where only an internal artifact is specified.
5. One human integrator owns workspace manifests, lockfiles, migration
   ordering, SQLx metadata, API composition, generated files, shared layouts
   and CI. Assign other agents disjoint domain or feature files; if two
   rows touch the same file, queue merges through that owner. No parallel
   edits to shared files, rewrites, speculative dependencies or scope growth.
   Reuse existing code. Record approved design changes before implementation.
6. Complete only when the outcome and standard stage exit above are met.
   Append status, date, changed paths, evidence, limitations and reviewer
   against the ID here. Do not infer completion from a scaffold or empty
   suite. Report blocked inputs rather than guessing. Continue other
   authorized work when its prerequisites permit.

### F | Stage 0 | Establish independent development (P0)

Read [onboarding](onboarding.md) and [deployment](../deployment/README.md).
Entry: approved foundation scope; no business data or screens.

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                   | Deliverable and completion                                                                                  |
| --- | ---- | --: | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| F01 | a    |   4 | R3 D3/21 API boot: replace exit in `apps/api`; attach workspace Tokio/Axum, validate configuration, trace request IDs, drain on shutdown. | Independent API command; invalid config fails visibly, logs contain no secrets.                             |
| F02 | a    |   5 | R3/18 D12/13/14 Core/db: introduce ID, decimal and time boundaries, SQLx pool and transaction lifecycle using existing Compose.           | Migration command and shell setup documented; connections recover or report failure, no speculative tables. |
| F03 | a    |   5 | R3 D15/16 Web: extend existing layout, styles and `cn` with approved tokens, focus, input, error and locale primitives.                   | Reusable accessible controls and formatting, no business page or duplicate shared package.                  |
| F04 | b    |   4 | R3/18 D9/11 API health: compose F01/F02, map approved liveness/readiness and errors, expose same-origin local routing.                    | Health distinguishes unavailable required dependencies from a live process; web still starts alone.         |
| F05 | c    |   5 | R3/18 D11/15 Contract: export without listener, reuse `scripts/generate-api`, package typed fetch and extend CI across both path filters. | OpenAPI and schema regenerate deterministically; drift blocks merge, no manual response types.              |

| ID  | Date       | Status      | Approval reference                                                                                       | Evidence or blocker                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Reviewer |
| --- | ---------- | ----------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| F01 | 2026-12-24 | Implemented | Owner authorized F01 implementation after planning review, 24 December 2026                              | `apps/api` config, middleware, `lib.rs`, `main.rs`; `pnpm dev:api`. fmt and Clippy clean. Manual: invalid variables exit 2 without echoing values; `x-request-id` generated (UUIDv7) or preserved; JSON request logs omit query strings; SIGTERM drains and forces close after grace. No automated tests per policy.                                                                                                                                                                                                                                                                                    | Pending  |
| F02 | 2026-12-24 | Implemented | Owner delegated task choice and asked for branch-only work, 24 December 2026                             | `crates/core` (`Id`, `Money`, `Timestamp`), `crates/db` (lazy pool, `ping`, transactions). fmt and Clippy clean. Manual against Compose PostgreSQL 18: ping, transaction, `uuidv7()` value accepted, UUIDv4 rejected, decimal JSON as string; with PostgreSQL stopped ping reports unavailable in the 2 s timeout and recovers without restart; config errors omit the URL. `pnpm db:migrate` not run (SQLx CLI not installed; no migrations by design). No automated tests per policy.                                                                                                                 | Pending  |
| F03 | 2026-12-24 | Implemented | Owner approved F03 after planning review (navy #002150, orange #F86800, English en-IN), 24 December 2026 | Tokens in `globals.css`; `components/ui`, `components/forms/field.tsx`, `components/common`; `lib/utils/format.ts`; Inter via `next/font`, `lang="en-IN"`. Lint, typecheck and `build:web` pass. Manual in browser on a temporary page (removed): accessible names, hint/error wiring, `aria-invalid`, loading `aria-busy`, 44px controls, 2px focus ring, `₹50,00,000.00` from a string, IST date conversion. Contrast computed for all token pairs (WCAG 2.2 AA). Not verified: real keyboard Tab traversal (tool limitation), screen readers, phone/tablet viewports. No automated tests per policy. | Pending  |
| F04 | 2026-12-29 | Implemented | Owner approved F04 and combining F01-F03 on one branch, 29 December 2026                                 | `apps/api` state, routes, errors and OpenAPI modules; dev-only `/api` rewrite in `apps/web/next.config.ts`. Manual: live and ready 200; with PostgreSQL stopped live 200 and ready 503 in 3 s, recovering without restart; 404 and 405 use the error envelope; browser fetch from the web origin returns 200 with `x-request-id`; web serves with the API stopped; OpenAPI document lists both routes. No automated tests per policy.                                                                                                                                                                   | Pending  |
| F05 | 2026-12-29 | Implemented | Owner approved F05 after planning review, 29 December 2026                                               | `export-openapi` binary, `scripts/generate-api`, `@billnosh/api-client` with `openapi-fetch`, `apps/web/src/lib/api/client.ts`, CI `api-contract` job. Manual: two generations produce identical files; an unknown path fails typecheck; the client reaches readiness from the browser; a modified generated file fails the drift command. CI job not yet run on GitHub. No automated tests per policy.                                                                                                                                                                                                 | Pending  |

### A | Stage 1 | Provision an accountable owner (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                                                                        | Deliverable and completion                                                                                        |
| --- | ---- | --: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| A01 | a    |   9 | R4.3 D10 Auth: global identity, Argon2id, hashed opaque sessions, secure cookies, CSRF, throttling, rotation and revocation.                                                                   | Sign-in, recovery token lifecycle and sign-out enforce approved expiry and lock policy; delivery is wired in A05. |
| A02 | a    |   5 | R4.1/18 D23 Audit: append actor, action, scope, time and approved reason fields, protect access and retention.                                                                                 | Internal audit writer and restricted history query; no sensitive payloads.                                        |
| A03 | a    |   7 | R4.1/4.2 D1 Tenancy: store organization, outlet, membership, lifecycle and effective scope; reject foreign outlet references.                                                                  | Internal scoped transaction context, no public registration or unguarded administration.                          |
| A04 | b    |   8 | R4.1 D23/40 Auth/permissions: bootstrap platform operator, enroll, enforce and recover MFA; separate admin grants from persistent superadmin access.                                           | Platform access requires approved identity controls; cross-tenant reads and writes attributable in A02.           |
| A05 | b    |   7 | R4.3/18/17.4 D18 Worker/db: claim PostgreSQL jobs, track scoped attempts, retry limits, failure and shutdown; wire A01 recovery via notifications using local Mailpit or authorized transport. | Delivery failures visible, no repeated business effect on retry; no external broker.                              |
| A06 | c    |   8 | R4.1 D22 Tenancy/auth: provision initial owner, handle existing identity, issue random expiring single-use credentials and controlled reissue via A05.                                         | Platform provisioning and forced replacement; no setup access before replacement or shared login.                 |
| A07 | d    |   8 | R4.2 D1/2 Tenancy: owner profile, outlet creation, contact, timezone, hours, service settings and suspension safeguards.                                                                       | Owner setup and authorized switcher; disabled scopes cannot accept new work, history retained per policy.         |
| A08 | d    |   7 | R8.2/8.4/16 D6/26/27/43 Billing: superadmin creates, versions and retires GST, invoice and statutory fields; organization selects default/custom version, owner gates outlet overrides.        | Platform field editor protects mandatory rules; new defaults never rewrite prior selections.                      |

### E | Stage 2 | Delegate access safely (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                               | Deliverable and completion                                                                                          |
| --- | ---- | --: | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| E01 | a    |   9 | R4.4 D2/40 Permissions: register actions, role templates, custom grants and protected approval limits by scope.       | Role editor and server evaluator union applicable grants then enforce organization restrictions.                    |
| E02 | a    |   6 | R4.4 D33 Employees: link profile to individual, invite, expire, reissue and activate via A05.                         | Employee roster distinguishes existing identities and pending invitations; activation alone grants no outlet.       |
| E03 | b    |   8 | R4.4 D2/33 Employees/tenancy: assign multiple roles and outlets, transfer, deactivate, revoke and retain attribution. | Extend A07 switcher to assigned employees; revoked access loses API and queued authority, no payroll or attendance. |
| E04 | c    |   6 | R18 D9/40 API/web: authorize `/ws` subscriptions, drop revoked scopes, notify changes and re-fetch after reconnect.   | Client connection state and recovery; missed events never replace stored facts.                                     |

### C | Stage 3 | Sell one authoritative catalog (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                        | Deliverable and completion                                                                      |
| --- | ---- | --: | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| C01 | a    |   8 | R5.1 D14/30 Catalog: typed category tree, item identity, dietary/tax references, serving units, lifecycle and normalized shortcode uniqueness. | Product editor rejects ambiguous shortcuts and retains archived references.                     |
| C02 | a    |   5 | R5.1/18 D20 Media: scoped upload/read, validate format, size, rights and retention using approved S3-compatible storage when required.         | Authorized image selector with unavailable fallback; no public access by default.               |
| C03 | b    |   8 | R5.1 D24 Catalog: version variants, modifier groups, selection bounds, component choices, preparation notes and media links.                   | Menu editor returns only valid selections; order quantity and serving units stay distinct.      |
| C04 | b    |   8 | R5.2 D24 Catalog: assign all/selected outlets, track local items, field overrides and inheritance reset.                                       | Assignment preview and effective menu show source per field; propagation preserves local edits. |
| C05 | c    |   9 | R5.1/5.2 D24/30 Catalog: resolve approved price precedence, schedules, outlet/channel availability and effective versions.                     | Price/availability editor and lookup return effective version without rewriting sale history.   |
| C06 | c    |   6 | R5.2 D25 Catalog: opt in to sharing, authorize source and target, copy permitted graph under new ownership.                                    | Template browser imports independent copies, denies private menus, never publishes to diners.   |
| C07 | d    |   6 | R5.2 D18/24 Catalog/worker: preview bulk changes, track per-outlet push version and retry failures.                                            | Progress view distinguishes pending, applied and failed outlets without duplicate updates.      |

### D | Stage 4 | Identify dining locations (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                             | Deliverable and completion                                                               |
| --- | ---- | --: | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| D01 | a    |   8 | R7 D14/16 Dining: store floors, areas, shapes, positions, seats and capacity; guard concurrent layout saves.        | Client-only Konva editor restores saved arrangement and flags stale revisions.           |
| D02 | b    |   6 | R7 D17 Dining: issue, rotate, revoke and resolve opaque outlet/table QR tokens with expiry and abuse controls.      | Printable table links reject mismatched outlets; no seat QR or staff grants.             |
| D03 | b    |   6 | R5.2/7 D24 Dining/catalog: bind area menu and approved price selection, staff assignment and occupancy transitions. | Floor view shows authorized area, table and waiter; order-driven transfers wait for O03. |

### O | Stage 5 | Capture service without lost orders (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                                | Deliverable and completion                                                                                                                                       |
| --- | ---- | --: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| O01 | a    |  10 | R8.1 D4/30 Orders: create source-linked order and versioned lines from C05; validate variant, modifier, quantities, item/order notes and availability. | Unified create/read/revise commands reject stale or repeated writes without duplicate lines.                                                                     |
| O02 | a    |   7 | R8.1 D32/39 POS: query C05 categories, search, favorites, recent items, shortcodes and rapid quantity selection.                                       | Separate responsive picker with visible cart on phone, terminal, tablet and desktop; disabled items cannot resolve as sales.                                     |
| O03 | b    |   9 | R7/8.1 D2/28 Orders/dining: coordinate transfer, merge, waiter change and approved cover counts with revisions; retain original line ownership.        | Live table summary shows permitted elapsed time, order amounts and stale state; conflicts preserve work and price history. B04 owns tax-inclusive bill previews. |
| O04 | b    |   8 | R8.1 D4/32 Orders/POS: bind cart to O01, retrieve by order/table, record approved holds, removal reasons, rejection and partial fulfillment.           | Cashier resumes saved work and sees retry/conflict states; save is not issue, dispatch or payment.                                                               |

### B | Stage 5 | Issue traceable restaurant bills (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                                                      | Deliverable and completion                                                                                                                                                                  |
| --- | ---- | --: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B01 | a    |   9 | R8.2 D6/12/26 Billing: derive reviewed inclusive/exclusive tax components, charges, exemptions and rounding from A08.                                                        | Draft calculation exposes exact breakdown and effective rule version for every line.                                                                                                        |
| B02 | a    |   8 | R8.3 D29/42 Billing: authorize item/bill discounts and coupon scope, validity, counts, concurrent redemption and reversal.                                                   | Promotion editor and eligibility result enforce organization ceiling and stricter outlet limits even with manager approval.                                                                 |
| B03 | a    |   8 | R8.4/13 D28/39 Device responsibility: authorize terminal mapping, version shared templates, persist print jobs, attempts and uncertain delivery.                             | Printer setup and spool controls distinguish retry from attributed reprint; station routing follows in K01.                                                                                 |
| B04 | b    |   8 | R8.3/8.4 D12/29 Billing: compose B01/B02, allocate split lines, discounts, tax and rounding remainder by approved method.                                                    | Draft split preview conserves original quantities and amount; not multiple tenders.                                                                                                         |
| B05 | c    |  11 | R8.4/14.1 D28/38 Billing: allocate approved fiscal number, freeze totals, line allocations and applicable recipe references, durably record finalization in one transaction. | Issue/lookup by bill number returns same invoice on retry even unpaid; unique consumption identity per allocation. N03/N04 integrate recipes and stock later, not via a billing dependency. |
| B06 | d    |   7 | R8.4 D28 Billing: authorize linked corrections/voids with reason, prior values and downstream adjustment references.                                                         | Bill history preserves original and adjustments; no inferred refund or physical restock.                                                                                                    |
| B07 | d    |   6 | R8.4 D28/39 Notifications/POS: render issued snapshot via B03 or approved consented electronic channel.                                                                      | Receipt view shows delivery state and marked reprints; neither issues another invoice.                                                                                                      |

### P | Stage 5 | Settle money independently (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                                                              | Deliverable and completion                                                                                                                    |
| --- | ---- | --: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| P01 | a    |   9 | R8.5/17.1 D12/28/42 Payments/customers: record attempts, cash tender/change, partial and multiple tenders, approved credit and later collections against a scoped customer identity. | Tender panel distinguishes unpaid, credit, collection and approved waiver with actor and reason; no automatic write-off or double settlement. |
| P02 | a    |   6 | R8.5 D2/40 Payments: open till, log float, authorized additions and withdrawals with evidence.                                                                                       | Drawer view retains immutable movement history separate from sales.                                                                           |
| P03 | b    |  12 | R8.5 D4/40 Payments: integrate one authorized card/UPI gateway, confirmation, timeout lookup, replay-safe callbacks and supported payment QR.                                        | Pending/confirmed/reversed states visible; lost responses do not prompt another charge or imply success.                                      |
| P04 | c    |   8 | R8.5 D28/42 Payments: allocate authorized partial/full refunds, link B06, record reason, original method and pending, failed or reversed attempts.                                   | Refund detail cannot exceed eligible amount; provider outcome and invoice status remain distinct.                                             |
| P05 | c    |   6 | R7/8.5 D4 Orders/POS composition: apply approved settlement and release rules to table, order and remaining dues.                                                                    | Open balances stay visible across terminals; payment does not silently close unrelated records.                                               |

### K | Stage 6 | Route and amend kitchen work (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                               | Deliverable and completion                                                                                             |
| --- | ---- | --: | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| K01 | a    |   7 | R9 D28 Kitchen: assign item/station routes, KOT template overrides, KDS and printer destinations via B03.             | Station setup identifies missing routes and authorized fallback.                                                       |
| K02 | b    |   9 | R9 D28/38 Kitchen: dispatch selected order quantities by station and round; link amendments and cancellation reasons. | Waiter sees acknowledged quantities and print failures; repeated dispatch creates no duplicate work or stock movement. |
| K03 | c    |   8 | R9 D4/28 Kitchen: record item/ticket preparation, ready, service and cancellation events; publish through E04.        | Filtered KDS timers and front-of-house alerts recover from stored state; prior rounds remain visible.                  |
| K04 | c    |   5 | R9 D28 Kitchen/device: reroute failed jobs, mark duplicate copies, show uncertain delivery and acknowledgement.       | Station recovery does not redispatch food or edit ticket history.                                                      |

### Q | Stage 7 | Accept first-party customer orders (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                      | Deliverable and completion                                                                        |
| --- | ---- | --: | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Q01 | a    |   7 | R10/17.1 D1 Customers: reuse P01 identity boundaries for permitted guest/contact data, scoped consent, identity links and retention choices. | Guest/contact flow respects approved anonymity and prevents cross-tenant matching.                |
| Q02 | a    |   7 | R10 D17/25 Catalog/public: publish outlet-specific menu, modifiers, price and stock status independently of templates; resolve D02.          | Mobile `/order/[businessSlug]/[outletSlug]` loads only published content and valid table context. |
| Q03 | b    |   9 | R10 D17/39 Orders: reprice submitted cart, bind guest/table, deduplicate, apply acceptance, payment and cancellation rules via O01/P03/K02.  | Customer receives scoped confirmation and status without access to other orders.                  |
| Q04 | c    |   8 | R10 D39 Orders/takeaway: extend Q03 to owned website, pickup scheduling, permitted delivery details and handover.                            | Branded ordering and pickup queue retain channel, preparation, payment and collection state.      |
| Q05 | c    |   5 | R17.4 D18 Notifications: route approved operational events by recipient and channel, persist preference, attempt and failure.                | Staff inbox and permitted customer updates recover missed alerts without leaking order details.   |

### I | Stage 8 | Connect contracted channels (P0)

Read the [provider evidence](product-plan.md#public-product-research).
Rows I03-I05 are separate adapters, not three copies of the common logic.

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                                   | Deliverable and completion                                                                                 |
| --- | ---- | --: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| I01 | a    |   8 | R11 D30 Integrations: scope encrypted connections, rotation, revocation, capability flags, mappings and replay-safe inbound records.                      | Connection console exposes supported actions only; invalid events never become orders.                     |
| I02 | b    |   9 | R11 D30 Integrations: compare catalog versions, publish validated field/offer mappings, track partial failures, timed item/store restoration and retries. | Sync view shows external differences for review, never overwrites C05 or physically closes outlet.         |
| I06 | b    |   9 | R11 D30 Orders/integrations: normalize accepted source IDs, rejection, timeout, pickup, rider and kitchen state; persist notification acknowledgement.    | Staff queue links one order per provider reference, flags late status, separates save/print/issue.         |
| I03 | c    |  14 | R11 D30 Zomato adapter: bind I02/I06 to verified menu fields, signed events, status and payout references.                                                | Authorized outlet can publish and process supported orders with visible exceptions.                        |
| I04 | c    |  14 | R11 D30 Swiggy adapter: bind independently verified capabilities, source IDs, updates, retries and settlement references.                                 | Unsupported writes stay disabled; approved inbound and status paths reconcile without assuming I03 parity. |
| I05 | c    |  12 | R11/17.4 D39 Messaging adapter: map consented address, add-ons, acceptance, supported availability and approved status templates via Q05.                 | Staff can trace a message order through KOT and supported notifications; no marketing consent inferred.    |

### R | Stage 9 | Explain a trading day (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                 | Deliverable and completion                                                                            |
| --- | ---- | --: | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| R01 | a    |   9 | R8.5/12.1 D12 Payments/integrations: match tender and channel references to provider statements, fees, refunds and bank receipts.       | Settlement worklist distinguishes delayed payout, missing evidence and genuine mismatch.              |
| R02 | a    |   8 | R12.1 D2/14 Reports: read scoped sales, tax, discount, category, item, channel, payment, staff, covers and exception totals.            | Drill-downs tie approved formulas to source records with timezone, status and freshness.              |
| R03 | b    |   9 | R8.5/12.1 D28 Payments: count drawer against P01/P02, reconcile R01, preserve dues, discrepancies, reasons and approved reopen history. | Manager close view distinguishes business day from calendar date; unresolved amounts never disappear. |
| R04 | b    |   7 | R12.1 D2/18 Reports/worker: compose outlet and combined dashboards, masked exports and approved scheduled delivery via Q05.             | Graphs and exports respect current grants at delivery; reports never write business records.          |

### L | Stage 10 | Preserve offline service (P0)

Stage 10 produces a durable, replayable invoice record, not confirmed stock.
Approve the design of N03/N04 before B05; require N04 before pilot use.

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                                 | Deliverable and completion                                                                                  |
| --- | ---- | --: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| L01 | a    |  10 | R13 D4/5/39 Device client: enroll outlet-bound device, protect local store and credentials, enforce offline access expiry, lock and lost-device policy. | Device controls show last authorization; no claim of instant remote revocation while disconnected.          |
| L02 | a    |  10 | R13/18 D4/38 API: persist operation identities, causal references, acknowledgements and authorized replay results for existing commands.                | Reconnect contract accepts retries once, reports conflicts and rejects unauthorized scope.                  |
| L03 | b    |  12 | R13 D4/39 Client: cache versioned menus and policies, persist order edits and KOT rounds, execute approved shared Rust rules locally.                   | Offline status shows available data; restart retains pending orders, amendments and dispatch identities.    |
| L04 | b    |   9 | R13 D28/39 Device: bind B03 spool to approved local printer transport, retain jobs and recovery state across restarts.                                  | Receipts and KOTs print without cloud access; unknown delivery remains explicit.                            |
| L05 | c    |  13 | R13 D12/38 Client: atomically journal approved offline number, B05 allocations, recipe version, invoice and linked cash operations.                     | Local issue and cash survive restart; digital confirmation remains online and stock is visibly provisional. |
| L06 | d    |  12 | R13 D39 Sync: replay L03/L05 through L02 in dependency order, persist progress, surface stale prices, duplicate numbers and concurrent edits.           | Operator can resolve conflicts without discarding evidence; R03 identifies unsynced terminals.              |
| L07 | d    |   7 | R13 D5 Desktop: package approved client and storage upgrades with rollback compatibility and device reassignment controls.                              | Supported terminals retain unsent operations across approved updates.                                       |

### N | Stage 11 | Account for every stock movement (P0)

Inventory and purchasing are **future** responsibilities. Introduce only
approved boundaries now; no reverse import from billing, catalog or orders.

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                                                                                                        | Deliverable and completion                                                                                                           |
| --- | ---- | --: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| N01 | a    |   8 | R14.1 D34 Inventory: define ingredient/packaged identities, locations, base units, conversion precision and versioning.                                                                                                        | Stock master distinguishes serving, order, purchase and stock units.                                                                 |
| N02 | b    |  10 | R14.1 D34 Inventory: post opening, adjustments, waste, expiry and compensating movements with lot, reason and source identity.                                                                                                 | Ledger and balances enforce approved reservation/negative policy; corrections preserve originals.                                    |
| N03 | b    |  10 | R14.1 D38 Inventory: version recipes, yields and intermediate production, resolve variants, modifiers, substitutions and combo components.                                                                                     | Recipe editor returns effective quantity breakdown and identifiable missing links, never silently uses latest for history.           |
| N04 | c    |  12 | R13/14.1 D38 Inventory: wire N03 version resolution into online and offline issue through application composition, consume B05/L05 allocations once, reconcile local references, record approved exceptions and compensations. | Unpaid bills consume once; split, replay, KOT, cancellation, refund and reprint cannot duplicate deduction or imply physical return. |
| N05 | c    |   8 | R14.1 D34 Inventory: count by location and batch, compare theoretical balances, approve variance entries and close/reopen.                                                                                                     | Count sheet displays pending movements, counted stock and reasons separately.                                                        |
| N06 | c    |   7 | R14.1 D18/34 Inventory/worker: compute thresholds, expiry windows and approved demand forecast with dated inputs.                                                                                                              | Stock alerts via Q05 show owner, freshness and insufficient history rather than invented demand.                                     |

### U | Stage 11 | Replenish outlets and measure food cost (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                              | Deliverable and completion                                                           |
| --- | ---- | --: | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| U01 | a    |   8 | R14.2 D34 Purchasing: maintain scoped suppliers, unit terms and versioned purchase requests, approvals, changes and cancellations.                   | Buyer sees open quantities by supplier and destination.                              |
| U02 | a    |   9 | R14.2 D34 Inventory: authorize source and destination, reserve dispatch, track transit, shortages, receipt and returns.                              | Transfer view balances both locations without treating in-transit goods as received. |
| U03 | b    |  10 | R14.2 D34 Purchasing: match partial goods receipts to U01, record quantity, lot, quality and cost, post accepted stock and supplier returns via N02. | Receiver sees discrepancies and remaining quantities; retries cannot double stock.   |
| U04 | b    |  10 | R14.2 D34 Inventory: convert outlet requests to commissary production, record raw inputs, actual yield, waste and outlet allocation via U02.         | Production batch identifies source lots and each receiving outlet.                   |
| U05 | c    |   8 | R14.2 D12/34 Purchasing: link supplier invoice, tax evidence, receipt differences and payment references without a second intake.                    | Searchable payable detail separates ordered, received, billed and paid amounts.      |
| U06 | c    |   9 | R14.1/12.1 D12/34 Inventory/reports: apply approved valuation to price history, recipes and yield, expose stock, waste, margin and variance.         | Cost and profitability views trace inputs and distinguish missing cost from zero.    |

### M | Stage 12 | Complete supported mobile coverage (P0)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                            | Deliverable and completion                                                                                  |
| --- | ---- | --: | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| M01 | a    |  10 | R15 D15/39 Mobile delivery: integrate approved browser/native lifecycle, secure device registration, update and background recovery using L01/L06. | Supported phone/tablet resumes pending operations without a second business engine.                         |
| M02 | b    |  12 | R15 D32/39 POS: adapt O02 through P05 and K02 to phone input, small screens, local printer transports and offline queue.                           | Full cashier journey including amendments, cash, invoice, recovery and printing, not a read-only companion. |
| M03 | b    |   8 | R15 D2/39 Mobile: expose approved manager, waiter, kitchen and owner views using E04, K03 and R04.                                                 | Role-limited actions and alerts show freshness, active outlet and unavailable offline controls.             |

### G | Pilot operations | Protect live service (P0)

Read [deployment](../deployment/README.md) and [security policy](../../SECURITY.md).
Operational overlay, not a renumbered product stage. No real data before
the pilot release gate, including qualified review and support readiness.

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                                    | Deliverable and completion                                                                                        |
| --- | ---- | --: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| G01 | a    |  10 | R19 D5/9 Infrastructure: package web/API/worker, isolate environments, route TLS and sockets via Caddy, provision scoped secrets and authenticated Valkey. | Deployable environment with private data services and independent credential rotation.                            |
| G02 | a    |   9 | R18/19 D19 API/worker: instrument latency, queue, sync, print and provider failures; ship redacted logs and metrics to approved monitoring.                | Dashboards and routed alerts identify affected service and recovery owner without sensitive data.                 |
| G03 | a    |   9 | R18/19 D8/40 Operations: implement protected audit retention, approved privacy export/deletion limits, incident contact and access procedures.             | Operator can handle a scoped request without erasing protected financial history.                                 |
| G04 | b    |  10 | R19 D5/21 Infrastructure: automate release ordering, compatible migrations, encrypted off-site backups, recovery and rollback procedures.                  | Versioned deployment and recovery runbook has responsible owners and evidence against agreed recovery objectives. |

### S | First commercial release | Operate paid accounts (P1)

Proposed placement after the broad pilot; decide plan constraints in A07
before issuing accounts. Do not confuse SaaS charges with restaurant receipts.

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                                                       | Deliverable and completion                                                                                                 |
| --- | ---- | --: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| S01 | a    |   8 | R4.5 D1/23/41 Subscriptions: superadmin creates and manages prices, plan versions, organization-specific subscriptions, trials, features, limits and approved usage counters. | Pricing editor previews and assigns terms without exposing negotiated prices or silently repricing existing subscriptions. |
| S02 | a    |   7 | R4.1/19 D22/40 Tenancy: implement authorized onboarding progress, outlet readiness and support escalation with auditable ownership recovery.                                  | Operator sees pending setup and support responsibility without impersonating staff.                                        |
| S03 | b    |  10 | R4.5 D12/18 Subscriptions: track recurring billing references, provider notifications, payment failures and restoration via approved billing channel.                         | Owner invoices and platform status reconcile retries separately from restaurant sales.                                     |
| S04 | c    |   8 | R4.5 D2/40 Subscriptions/API: apply approved entitlements, grace, suspension, export and offline expiry at access boundaries.                                                 | Owner warnings and usage reports match enforced limits; suspension preserves records and pending financial work.           |

### H | Stage 13 | Extend beyond POS accounting (P2)

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                | Deliverable and completion                                                                        |
| --- | ---- | --: | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| H01 | a    |  10 | R16 D34 Billing: link approved estimates, sales orders, delivery documents and sales invoices with distinct numbering. | Document conversion preserves lineage and cannot rebill a POS sale.                               |
| H02 | a    |   9 | R16/14.2 D34 Purchasing/accounting: extend U05 with approved purchase documents, return links and supplier credits.    | Supplier history reconciles goods and documents without reposting receipt quantities.             |
| H03 | b    |  11 | R16 D12/28 Accounting: issue linked credit/debit notes, allocate receipts and supplier settlements across balances.    | Customer and supplier statements reconcile partial allocations, returns and unapplied amounts.    |
| H04 | c    |  12 | R16 D6/34 Integrations: map approved accounting export, bank matching and statutory connector for one jurisdiction.    | Accountant sees submission references, exceptions and retry status; no unsupported filing claims. |

### X | Extended operations | Deliver remaining product targets (P2)

Proposed placement only. Each row requires a separate scope decision;
conditional examples are not new requirements. Use the
[capability baseline](capability-baseline.md) and [research](../research/COMPETITIVE_ANALYSIS.md).

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                                        | Deliverable and completion                                                                      |
| --- | ---- | --: | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| X01 | a    |   8 | R17.1 D37 Customers: extend Q01 with approved cross-channel identity review, history, preferences and consented feedback.                      | Profile and complaint view expose provenance and reversible matching, not automatic merges.     |
| X02 | a    |   9 | R17.2 D37 Dining: manage availability, bookings, waitlist, confirmation, cancellations, no-shows and table assignment.                         | Host view prevents competing allocations under approved hold rules.                             |
| X03 | a    |   6 | R17.2 D37 Orders: issue scoped service tokens, notify readiness and record handover/expiry.                                                    | Public queue shows permitted identifiers only, separate from table QR.                          |
| X04 | a    |   7 | R17.5 D12 Payments: record approved expense category, evidence, method, correction and linked drawer impact.                                   | Expense register and close totals exclude duplicate purchases and payouts.                      |
| X05 | b    |  10 | R17.1 D37 Customers: append loyalty earn, redeem, expiry, refund and approved manual adjustments.                                              | Member balance traces each change and prevents duplicate redemption.                            |
| X06 | b    |   8 | R17.1 D37 Customers: build nested AND/OR audience rules over approved visit, spending, location and date fields.                               | Segment editor previews counts, saves and refreshes scoped audiences without bypassing consent. |
| X07 | b    |  10 | R17.2 D37 Public/device: bind approved kiosk to outlet, reuse Q03, payment, assistance and X03 handover.                                       | Accessible kiosk clears prior guest context and recovers interrupted submission.                |
| X08 | c    |  10 | R17.1 D29/37 Notifications: schedule approved channel templates for X06 with optional offers, opt-outs, budget and delivery tracking.          | Campaign dashboard separates sends, provider receipts, redemptions and supported attribution.   |
| X09 | c    |   8 | R14.2 D37 Purchasing: normalize authorized supplier quotes by unit, freshness and terms.                                                       | Comparison view distinguishes stale or unavailable prices from orderable offers.                |
| X10 | c    |   9 | R14.2 D37 Purchasing: extract candidate invoice fields from authorized files, flag uncertainty, require human confirmation before U05.         | Review surface links source and discrepancies; no automatic posting.                            |
| X11 | d    |  10 | R17.3 D37 Reports: integrate one approved advisory use case with scoped inputs, provenance, uncertainty and human review.                      | Operator may dismiss suggestions; no autonomous financial, menu or stock action.                |
| X12 | d    |  12 | R2/4.5 D1/2 Enterprise: if approved, add brand/department assignments, delegated menu policy and consolidated reporting within business scope. | Head office can filter authorized outlets without creating implicit cross-tenant rights.        |

### J | Last-stage decision | Migrate only approved sources (P3)

Conditional, excluded from base forecast. Require authorized exports and a
cutoff before work; preserve source access early without beginning migration.

| ID  | Wave |  PD | Requirement; purpose and technical work                                                                                            | Deliverable and completion                                                                        |
| --- | ---- | --: | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| J01 | a    |   8 | R6 D35/39 Import responsibility: secure upload, column mapping, preview, scoped batch identity, retention and explicit commit.     | Import console exposes row errors, retry and approved partial-failure semantics.                  |
| J02 | b    |   6 | R6 D22/33 Tenancy/employees: apply outlet and staff mapping through A07/E02/E03.                                                   | Duplicate review retains role boundaries and invitations; no password import.                     |
| J03 | b    |   8 | R6 D24/35 Catalog: map categories, modifiers, choices, prices and assignments with human-confirmed match suggestions.              | Preview distinguishes new, matched and ambiguous items without silent merge or override loss.     |
| J04 | b    |  12 | R12.2 D36/39 History/reports: preserve original IDs, amounts, missing fields, cutoff and provenance in separate read-only history. | Reconciled counts and totals include history once; no live bill, payment, KOT or inventory event. |
