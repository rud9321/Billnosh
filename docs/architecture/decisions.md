# Billnosh decision register

[Documentation home](../README.md) | [Architecture](README.md)

Records what has been decided, what is proposed, and what is still open.
Agreed decisions are binding for new work; changing one requires a new entry.
This register is not approval to implement a feature.

## Agreed decisions

| #   | Topic                 | Decision                                                                                                                                                                                                                    |
| --- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Tenancy               | Business = tenant; a business has one or more outlets. Business and outlet are distinct authorization scopes.                                                                                                               |
| D2  | Memberships           | One user account may belong to multiple businesses; employees may hold multiple roles per business and assigned outlet. Role grants combine additively, with organization policy restrictions taking precedence.               |
| D3  | Architecture          | Monorepo; Next.js frontend; Rust modular monolith API plus a separate worker process; no premature microservices.                                                                                                           |
| D4  | Ownership             | Rust enforces business rules, permissions, money, and order/payment state; the frontend owns presentation.                                                                                                                  |
| D5  | Deployment            | Central cloud SaaS with offline-capable clients. The earlier post-pilot offline timing is superseded by D39. |
| D6  | Market                | India and GST first, designed so jurisdictions and tax rules can be extended. Exact rules need expert validation.                                                                                                           |
| D7  | Roadmap               | The Stage 0–13 sequence in [roadmap](../workflows/roadmap.md) is authoritative. Estimates in the [product plan](../workflows/product-plan.md) are provisional person-days, not calendar commitments.                        |
| D8  | License               | Billnosh source is proprietary (all rights reserved). Third-party dependencies must pass license review (`deny.toml` for Rust).                                                                                             |
| D9  | Same origin           | Web and API share one origin: Caddy routes `/api/*` and `/ws` to Rust and everything else to Next.js. Simplifies cookies and CSRF and avoids CORS in production.                                                            |
| D10 | Authentication        | Planned in Rust: opaque session tokens in HttpOnly, Secure, SameSite cookies; hashed sessions stored in PostgreSQL (optionally cached in Valkey); Argon2id passwords. Better Auth is not used. Not implemented. |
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
| D22 | Organization setup    | A platform superadmin or authorized admin provisions an organization and gives its initial owner temporary credentials. The owner must replace them at first sign-in; credentials must be random, single-use, short-lived, and securely delivered. |
| D23 | Platform superadmin   | Platform superadmin access is persistent and cross-tenant for read/write operations; changes are audited. This is separate from organization and outlet roles. MFA is required under D40; enrollment, recovery, reason capture, and other safeguards remain to be designed. |
| D24 | Menu inheritance      | Organization menus can be assigned to all or selected outlets. Updates propagate for inherited items; outlet-local items and explicit outlet overrides are preserved. |
| D25 | Menu sharing          | A menu marked shareable/public can be copied by another organization as an independent copy. Public template sharing is separate from customer-facing menu publication. Private-menu access requires a future approved permission model; default is deny. |
| D26 | Tax defaults          | Superadmin publishes versioned jurisdiction-specific defaults. New organizations may use the current default or configure their own. Later platform-default changes affect new organizations only, not existing organizations silently. |
| D27 | Outlet tax overrides  | Outlets inherit organization tax settings. An organization owner may explicitly enable outlet-level overrides; changes are audited. Tax rules require qualified review. |
| D28 | Document changes      | Organization-level invoice and KOT templates/settings can be shared with outlets. Safe changes are allowed before finalization/dispatch; finalized invoices use correction/void records and dispatched KOT changes use amendments, not silent overwrites. |
| D29 | Discounts and coupons | MVP target includes basic manual item/bill discounts and simple coupon codes. Organization maximum discount is a hard ceiling; organization coupons can target all or selected outlets; outlets may add stricter local rules. Coupon channels and stacking remain open. |
| D30 | Menu integrations     | Billnosh catalog is the source of truth. Channel-specific mappings and overrides are separate; external edits are surfaced for review, not silently imported. Core catalog precedes Zomato, Swiggy, and other provider adapters. |
| D31 | Inventory trigger     | Superseded by D38 on 23 December 2026. Originally, consumption was tied to KOT confirmation, with cancellation treatment based on preparation state. |
| D32 | POS devices           | Desktop/touchscreen terminals and tablets, with keyboard/touch shortcuts including item shortcodes. The earlier post-pilot timing for full cashier POS on phones is superseded by D39. |
| D33 | Employee scope        | Initial employee management covers POS identities, invitations, organization/outlet assignments, multiple roles/permissions, activation, and offboarding. Attendance, shifts, leave, and payroll are excluded for now. |
| D34 | Product scope         | Product target includes full multi-outlet inventory and restaurant POS billing, plus broader invoicing/accounting in a separate later phase. Detailed accounting scope is not yet approved. |
| D35 | CSV imports           | Plan CSV imports for outlets, employees, and menus. The earlier respective-stage timing is superseded by D39; formats, validation, matching, duplicate handling, and update behavior remain open. |
| D36 | Historical invoices   | If external historical invoices are migrated, keep them as read-only history included in Billnosh reports, subject to accessible exports and approved reconciliation and reporting rules. These are not newly issued invoices. Timing and inclusion are addressed by D39. |
| D37 | Capability gaps       | All capability areas and operational gaps identified in the [capability baseline](../workflows/capability-baseline.md) are product implementation targets, including customer engagement, reservations, tokens, kiosks, ordering website, purchasing tools, invoice extraction, and AI-assisted features. Detailed behavior, priority, stage placement, dependencies, and module approval remain open. |
| D38 | Inventory trigger revision | On 23 December 2026 the user chose invoice finalization, even when unpaid, as the trigger for recipe-based theoretical consumption. Apply consumption once; KOT dispatch, payment confirmation, and reprints are not separate deduction triggers. Cancellation, wastage, void, refund, split-bill, and correction treatment require further approval. Supersedes D31. |
| D39 | Pilot scope revision | On 23 December 2026 the user targeted all previously discussed restaurant types and order channels, full discussed inventory, printing, and mobile phones, desktops, POS terminals, and tablets for the pilot, including full cashier POS on phones. Core POS should work offline for menus, orders, KOTs, invoices, cash, and printing; device coverage and detailed offline behavior remain open. External channels and payment confirmations still require connectivity and verified provider access. Imports, including historical invoices, are to be considered at the last stage, with final timing and inclusion to be decided later. Supersedes the post-pilot timing in D5 and D32 and the stage-aligned import timing in D35. |
| D40 | Delivery and safeguards | On 23 December 2026 the user accepted incremental delivery, early offline/inventory design and provider-access verification, individual staff accounts, server-enforced outlet permissions, auditable financial corrections, and MFA for platform superadmins. Define MFA enrollment/recovery, device support, offline semantics, and acceptance criteria before implementation. This direction does not authorize unapproved module details. |
| D41 | SaaS pricing | 23 December 2026: the platform superadmin creates and manages subscription pricing through a dynamic screen. Support custom subscriptions and trials. This is Billnosh pricing, not restaurant menu pricing. |
| D42 | Restaurant financial policy | 23 December 2026: follow the selected restaurant POS reference for customer credit, refunds, discounts and waivers. Preserve D12, D28, D29, D38 and D40. Unverified limits, permissions, accounting treatment and exception rules are not approved by analogy. |
| D43 | Configurable compliance fields | 23 December 2026: the platform superadmin creates and manages dynamic fields for GST, invoicing and statutory compliance. Preserve D6, D26-D28 and qualified review. Field configuration does not authorize arbitrary tax formulas or removal of mandatory obligations. |
| D44 | Decision authority | 23 December 2026: resolve routine product and engineering decisions independently. Only the business owner may finalize material trade-offs. Preserve confirmed decisions, record pending approvals and continue independent authorized work. See [decision authority](#decision-authority). |
| D45 | API versioning and errors | 29 December 2026 (F04): REST routes live under `/api/v1`. Errors use `{"error":{"code","message"}}` with a stable snake_case code and no internal details; the request ID is in the `x-request-id` header. Health liveness is independent of dependencies; readiness returns 503 when PostgreSQL is unavailable. |

See the [policy handoff](../workflows/product-plan.md#commercial-financial-and-compliance-policies)
for proposed behavior, implementation owners and evidence limits.

## Decision authority

**Follow confirmed decisions first.** Do not reopen them or use a routine
choice to override them. D44 replaces blanket requests for owner approval
of routine details. It does not itself authorize development, deployment,
spending or an expansion of the assigned scope. Technical review, evidence
of completion and qualified professional review remain distinct from owner
approval.

**Decide independently** within the authorized scope: ordinary product
details, implementation sequencing within D7, technology selection, code
organization, database and API design, coding standards, routine security
improvements and standard architecture patterns. Apply existing constraints,
record consequential rationale in the relevant guide and proceed. Classify
by impact, not by whether a decision sounds technical.

**Require business-owner approval before finalizing:**

| Area | Material trade-offs |
|---|---|
| Product scope | Adding or removing major modules, new business capabilities, significant MVP expansion or changes to target customers. |
| Operating costs | Paid API, AI service or licensing dependencies, expensive vendors, significant recurring infrastructure, storage, bandwidth or operating costs. |
| Business model | Subscription or pricing strategy, monetization, SaaS offering, customer onboarding or commercial operations. |
| Architecture | Complex distributed infrastructure, materially different cost models, significant maintenance burden, migration risk or vendor lock-in. |
| Legal and operations | Significant regulatory obligations, consequential financial, payment or data-handling policy, customer contracts or service availability commitments. |

For example, designing the D41 plan editor is routine; choosing a new
charging model is not. Designing field validation under D43 is routine;
changing statutory treatment is not. Owner approval cannot replace legal review.

### Approval procedure

1. Record **Approval required** in the [pending checklist](../../PENDING_REQUIREMENTS.md#owner-approval-queue)
   with affected task IDs and the last safe decision point. Hold only the
   dependent decision or work. Continue independent work within the current
   authorization; do not treat silence as approval.
2. When a decision is needed, explain the business problem, lead with the
   recommended option and why, then give at least one reasonable alternative.
   Compare scope, development effort, recurring cost, operational complexity
   and long-term consequences. Label unknowns and estimates explicitly.
3. Explain the impact of delay and request one focused decision. Record the
   outcome, date, rationale and affected tasks; update the relevant plan
   and register before resuming dependent work. Do not repeatedly ask about
   a settled choice.

## Proposed, not yet approved

- A PostgreSQL transactional outbox for reliable event publication, with
  WebSockets as a notification channel rather than the system of record.
- PostgreSQL row-level security as defense in depth, using `SET LOCAL`
  tenant context inside transactions managed by `billnosh-db`.
- Whether the active business/outlet appears in back-office URLs (for
  example `/b/[businessId]/...`) or only in client context.

## Open decisions

Resolve and record before the corresponding module starts:

1. Session lifetime/rotation, MFA, credential recovery, CSRF strategy,
   temporary credential delivery/expiry, brute-force and rate limits.
2. Exact role/permission catalogue, private-menu sharing permissions,
   ownership transfer, platform-superadmin MFA enrollment/recovery and reason capture, and
   organization/outlet approval thresholds.
3. D41 pricing basis, custom terms, trial eligibility and duration, renewal,
   limits, grace periods and enforcement.
4. Tax jurisdictions and GST/VAT rules, inclusive/exclusive pricing,
   rounding, discounts, service charges, invoice numbering, refunds, and
   retention. Requires qualified tax/accounting review.
5. Order, table, KOT, invoice, and payment state machines; split bills,
   partial settlement, concurrency, retries, and cancellation.
6. API pagination, concurrency control, rate
   limits, uploads, and WebSocket protocol.
7. QR token lifetime, rotation, seat-level QR scope, table transfers, and
   abuse prevention.
8. Coupon channels, per-customer/campaign limits, stacking, and whether
   campaigns can be mandatory or outlet opt-in beyond the agreed ceiling.
9. Provider-specific API access, menu field mappings, sync approvals,
   webhooks, retries, reconciliation, and commercial agreements (including
   Swiggy/Zomato).
10. Inventory reservation policy, preparation-start signal, negative-stock
    behavior, costing method, recipe yields/unit conversions, count variance,
    batch/expiry rules, and financial integration.
11. Broader accounting boundary: estimates/orders/challans, sales and
    purchase invoices, credit/debit notes, ledgers, e-invoicing/filing,
    reconciliation, and retention.
12. Offline scope, conflicts, synchronization, printing, and reconciliation.
13. Hosting provider/region, availability, backup/restore objectives,
    privacy/retention, incident response, accessibility, languages, devices,
    performance targets, and design system.
14. CSV column formats, permissions, duplicate and update policy, partial
    failures, secure onboarding, and menu-matching workflow.
15. Historical invoice source formats, cutoff, source/outlet mapping,
    missing data, cancellations, refunds, report inclusion, and reconciliation.
16. Detailed workflows, provider access, data and privacy requirements,
    sequencing, and approval for the capability targets in D37.
17. Stock treatment for preparation or cancellation before invoicing, invoice
    voids/corrections, refunds, split bills, partial fulfillment, and
    unavailable recipes under D38; define the invoice-finalization event and
    deduplication contract before inventory implementation.

Record each resolution with owner, date, rationale, and implications.
