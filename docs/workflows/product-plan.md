# Billnosh product and implementation plan

[Documentation home](../README.md) | [Product requirements](../product.md) |
[Roadmap](roadmap.md) | [Decision register](../architecture/decisions.md)

## Status and how to use this plan

This is the planning baseline for product, design, engineering, QA, and AI
agents. It consolidates decisions from product discussions and public
integration research. It is not approval to implement a stage, and none of
the business functionality described here exists yet.

Use the status labels consistently:

- **Agreed**: the user selected or confirmed this direction.
- **Planned**: part of the target product, but detailed requirements still
  need approval.
- **Open**: resolve routine details independently under
  [D44](../architecture/decisions.md#decision-authority); record material
  trade-offs for owner approval without blocking unrelated authorized work.
- **Later**: part of the long-term product, intentionally not in the first
  delivery.

The [decision register](../architecture/decisions.md) is authoritative when a
decision is marked agreed. Update it and the relevant domain guide when a
decision changes. The [roadmap](roadmap.md) orders delivery and defines gates.

## Product target

Billnosh is a multi-tenant restaurant operations and POS SaaS. An organization
(business/tenant) owns one or more outlets. The organization manages shared
policies, employees, roles, permissions, catalogs, and selected operational
settings; each outlet performs its own service and maintains permitted local
items and overrides.

Billnosh aims to cover the agreed restaurant operations requirements using its
own workflows and typed domain model. The
[capability baseline](capability-baseline.md) identifies areas that still
need detailed requirements and approval. All areas and outstanding
capabilities in that baseline are implementation targets; their inclusion
does not authorize starting a module or put them all in the initial MVP.
Zomato, Swiggy, and other online food portals are separate channel integrations.
Provider contracts, required fields, commercial access, and supported actions
must be verified separately for each provider.

Public restaurant-product material and guides are reference inputs for
workflow details, including role separation, area menus, station printing,
day-end reconciliation, and migration. They do not decide Billnosh's MVP,
security architecture, owner onboarding, tax treatment, integration access,
or implementation contracts. See the [workflow scenarios](restaurant-operations.md)
and [pending checklist](../../PENDING_REQUIREMENTS.md) before approving work.

## Pilot scope direction

The user targets all previously discussed restaurant types and order
channels, the full discussed inventory scope, and receipt/kitchen printing
for the pilot. Devices include desktops, POS terminals, tablets, and phones,
with full cashier POS on phones. Core POS must work offline for menus, orders,
KOTs, invoices, cash, and printing; supported devices, offline inventory,
conflicts, synchronization, financial rules, and printer compatibility remain
open. Provider-dependent channels and confirmed digital payments need their
external services and agreements.

Consider CSV imports and historical invoice migration at the last stage;
the user will decide their final timing and inclusion later. The broader pilot
scope is modeled in the [delivery forecast](#delivery-forecast), without
automatically approving implementation or unrelated additional targets.

### Product outcomes and release gates

Use the [ledger IDs](roadmap.md#execution-ledger) to trace each outcome.
These are proposed acceptance boundaries, not claims of working software.

| Milestone                                   | Outcome to demonstrate                                                                                                                                              | Evidence needed before advancing                                                                                                         |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Authorized outlet (F-A-E)                   | An owner can onboard individual staff and limit their work to assigned outlets.                                                                                     | Reviewed grants, access revocation and attributable privileged actions, including superadmin MFA.                                        |
| Internal service (C through K)              | A cashier completes a counter sale and a waiter handles multiple table rounds without losing amendments, printing twice unintentionally or charging again on retry. | Trace order, tickets, issued documents, adjustments and tender balances separately. This is not a live pilot.                            |
| Connected operations (Q-I-R)                | Operators can identify each incoming order, recover missed updates and explain cash and provider differences.                                                       | For each channel record actual access, supported actions and reconciliation exceptions; unavailable channels remain blockers.            |
| Broad pilot (L-N-U-M-G plus preceding work) | Staff can continue agreed core service offline and reconcile after reconnect; full inventory, procurement and phone cashier workflows are usable.                   | Approved venue/channel/device/printer matrix, stock and finance reconciliation, recovery evidence and [pilot gate](#pilot-release-gate). |
| Commercial (S)                              | A merchant can onboard, pay for service and obtain support without losing operational history when the plan changes.                                                | Pilot sign-off, terms, support responsibility, recovery objectives and release authorization.                                            |

For each pilot combination record venue, outlet scale, channel, role,
device/OS, printer connection, online and offline actions, peak load,
agreed time or reliability target, observed outcome, exception owner and
approval. Measure time to enter a common order, dispatch-to-station delay,
oldest pending sync and unexplained close variance. Targets need operator
and finance agreement. A missing target is not a pass. Duplicate financial
postings, duplicate recipe consumption or unauthorized access block release.

## Agreed organization and access lifecycle

1. A platform superadmin or authorized platform admin provisions an
   organization and creates its initial organization owner.
2. The owner receives temporary credentials, must replace them at first sign-in,
   and completes organization setup. Temporary credentials must be random,
   single-use, short-lived, and delivered through an approved secure channel;
   never use a shared organization login.
3. The organization owner configures business details, chooses tax settings,
   creates outlets, assigns menus and policies, creates employees, and assigns
   roles and permissions.
4. An employee can hold multiple roles at organization scope and at each
   assigned outlet. Role grants combine additively, but organization policy
   restrictions always take precedence.
5. Employees can switch only among outlets to which they are assigned. The
   backend resolves and checks scope for every request; a client-selected
   outlet is not proof of access.
6. Employee scope currently means POS employee identities, invitations,
   organization/outlet assignments, roles, permissions, activation, and
   offboarding. Attendance, shifts, leave, and payroll are not included in
   this scope.
7. Platform superadmin access is a separate platform-level role with
   persistent cross-organization read/write capability and audited changes.

The initial credential workflow is selected by the user; authentication
details, MFA enrollment/recovery, credential recovery, and
temporary-credential delivery still need security design before implementation.
Superadmin MFA is required under D40. An emailed one-time setup link remains a
reference recommendation, not an approved change to this lifecycle. Area-level staff
restrictions, individual discount limits, and their interaction with
organization/outlet policies also remain open.

## Menu and catalog plan

### Organization and outlet menus

- An organization can create menus and assign them to all or selected outlets.
- Organization changes propagate to inherited items at assigned outlets.
- Outlets may add local products and make explicit local overrides. These are
  preserved when organization-level menu changes propagate.
- Menu import from another organization is allowed only when that source menu
  is explicitly marked shareable/public. Import creates an independent copy,
  not a live link. Source ownership and reuse rights must be respected.
- Sharing a menu template with other organizations is distinct from publishing
  a customer-facing menu for QR or online ordering.
- Private-menu access permissions are intentionally open. Until those rules
  are approved, private menus must not be exposed to other organizations.
- Public template reuse and customer-facing publication must never expose
  private organization data or grant access to the source organization.

### Typed menu capabilities

Build a normalized, provider-neutral catalog with fields grouped by purpose;
do not make one arbitrary JSON object the core product model and do not put
every provider's special fields on every item.

- **Identity and placement:** stable Billnosh ID, name, description, category,
  subcategory, internal SKU/PLU/shortcode, sort order, and lifecycle status.
- **Sellable item classification:** product kind, dietary tags, and
  jurisdiction-specific tax classification where applicable.
- **Serving and variants:** portion/serving size and unit; variants such as
  half/full or size, with variant-specific price and availability.
- **Modifiers and add-ons:** ordered modifier groups, required/optional state,
  minimum/maximum selections, selectable options, and option-specific prices.
- **Pricing and tax:** outlet-, menu-, and channel-specific prices and
  effective periods; tax rules remain separate from product identity and are
  reviewed by a qualified tax professional.
- **Availability and operations:** outlet/channel availability, time/day
  schedules, in-stock state, preparation station, and kitchen preparation
  time when supported.
- **Media and labels:** images and channel-appropriate descriptions and tags.
- **Inventory linkage:** recipe/component links and ingredient quantities per
  serving; combo components remain traceable to their component recipes.
- **Provider mappings:** external item/category/variant/modifier IDs,
  provider-specific supported attributes, sync status, validation errors, and
  last-published version.

Keep these concepts distinct: serving size, ingredient quantity in a recipe,
stock on hand/availability, and quantity ordered. A provider adapter may map
or validate its own fields; provider requirements must not silently become
universal catalog rules.

For discussion only, an illustrative item could be:

```json
{
  "id": "item-1",
  "name": "Paneer Tikka",
  "description": "Grilled marinated paneer",
  "category": "Starters",
  "shortcode": "PT01",
  "dietary_tags": ["vegetarian"],
  "variants": [{ "name": "Full", "price": { "amount": "250.00", "currency": "INR" } }],
  "modifier_groups": [
    {
      "name": "Extras",
      "options": [{ "name": "Extra paneer", "price": { "amount": "50.00", "currency": "INR" } }]
    }
  ],
  "outlet_ids": ["outlet-1"],
  "channels": ["pos"],
  "kitchen_station": "grill",
  "recipe_id": "recipe-1"
}
```

This is not an API contract, database schema, tax calculation, or requirement
that these concepts live in one record. Field formats and required values need
approval; prices are illustrative.

### Fast POS menu selection

The POS item picker is a task-focused screen backed by the same catalog as the
back-office menu editor. Plan:

- category browsing, fast search, favorites/top sellers, and recent items;
- item-wise shortcodes/PLUs that add the correct item quickly, with collision
  validation and safe behavior when items are disabled or changed;
- quantity entry, quick variant/add-on selection, and a visible cart;
- clear unavailable states by outlet and channel;
- keyboard navigation/shortcuts and large touchscreen controls;
- organization-level shortcode defaults with outlet overrides only if approved
  during detailed requirements.

The pilot device targets include desktop/touchscreen terminals, tablets, and
phones, including a complete cashier POS on phones. Adapt the layout to the
device while preserving the same core workflow. Define the supported
platforms, browser/native approach, offline capabilities, and Billnosh's own
usability and performance acceptance criteria.

Reference notes additionally suggest numeric/alphabetic and multiple
shortcodes, direct bulk-quantity entry, held orders, order lookup, item
removal reasons, open items and price overrides. Their limits, permissions,
tax and inventory treatment, and MVP inclusion remain to be approved; see
the [restaurant workflows](restaurant-operations.md).

## Channel integrations

Billnosh's catalog is the source of truth. A channel integration publishes
selected menus and keeps channel mappings, prices, availability, and provider
IDs separate from the canonical catalog.

- Core organization/outlet menu management is delivered before aggregator
  integrations.
- Zomato, Swiggy, and other food portals are separate adapters in the
  integrations stage, subject to official API access and commercial approval.
- Provider capabilities differ. Adapters validate required fields and
  constraints, report actionable errors, track publishing state, and support
  safe retries.
- A channel-side edit is surfaced as a proposed difference for review; it does
  not silently overwrite the Billnosh master.
- Order ingestion, menu publishing, stock toggles, price sync, offers, and
  payout reconciliation are separate provider capabilities. Do not claim a
  provider supports them until its current contract has been verified.

Zomato's public POS integration docs describe menu/item/category updates,
dietary tags, prices, charges/taxes,
timings, variants, add-ons, descriptions, and kitchen preparation time, with
provider-specific validation. Swiggy's restaurant menu-write contract was
not verified from public technical documentation; confirm it through
partner/API onboarding before specifying field mappings. See the
[capability baseline](capability-baseline.md) and
[public product research](#public-product-research).

## Commercial, financial and compliance policies

**23 December 2026.** [D41-D43](../architecture/decisions.md) confirm
product direction. The workflows below are recommendations for specification,
not approved commercial values, legal advice or permission to implement.

### D41: superadmin subscription pricing

S01 owns a platform pricing screen, not a menu-price editor or automated
demand pricing. Propose a plan list and editor with name, currency, amount,
billing interval, billing unit, included features, usage limits, effective
dates and trial terms. Support a custom subscription for one organization
without changing the standard offer or exposing negotiated terms to others.
Preview the price, features, eligible organization and trial end before
activation. Record who published each version and when. Retiring an offer
should prevent new assignments without rewriting existing agreements.

S03 uses the assigned version for renewal and billing history. S04 enforces
entitlements and reports trial expiry, conversion, payment failure and grace
status. Do not assume automatic charging, renewal or suspension. Approve
trial eligibility, duration, extensions, conversion consent, proration and
existing-customer treatment before activation. Keep SaaS invoices and
restaurant customer payments separate.

### D42: restaurant financial workflows

Use the [restaurant scenarios](restaurant-operations.md#payment-split-and-credit-scenarios).
Public guidance reviewed 23 December 2026 supports individual permissions,
discount caps and restricted refunds. It does not establish a complete
credit or waiver policy. The following are proposed Billnosh controls:

| Operation                 | Proposed workflow                                                                                                                                  | Required distinction                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Customer credit (P01/P05) | Identify the customer, show authorized outstanding balance, allocate approved dues to the invoice and link later collections to open amounts.      | Unpaid is not automatically customer credit. Collection is not another sale. |
| Refund (P04/B06)          | Require refund authority, original transaction, reason and refundable balance. Track partial, pending, failed and completed refunds separately.    | A refund does not silently void an invoice or restore stock.                 |
| Discount (B02/B04)        | Apply permitted item or bill reductions before issue. Escalate above staff authority, never above the organization ceiling or stricter outlet cap. | Coupon redemption, approval and tax treatment are separate.                  |
| Waiver (P01/P05)          | Show the residual amount; require explicit authority, amount, reason and audit trail. Leave any unapproved remainder outstanding.                  | No automatic write-off, fictitious cash payment or silent invoice edit.      |

E01 defines separate grants. R02/R03 distinguish discounts, credit issued,
collections, refunds and waivers by actor and outlet. Confirm limits, reversal
rules, tax treatment and closure policy before enabling these actions.
Offline cash support does not automatically authorize offline credit,
waivers or provider refunds.

### Financial control recommendations

Apply [D42 evidence](restaurant-operations.md#payment-split-and-credit-scenarios)
to E01, B02/B06, P01/P04/P05 and R02/R03. Proposed safe defaults pending
the [owner decisions](../../PENDING_REQUIREMENTS.md#owner-approval-queue):

- Keep discretionary credit and waivers disabled until scoped grants and
  limits exist. Require a named customer for credit, approved exposure
  including existing dues, due date, approving actor and invoice allocations.
  A partial collection reduces only the linked balance; never book new sales.
- Let cashiers apply only eligible discounts within their authority. A
  manager may approve within policy but never exceed D29. Preserve the
  amount, calculation basis, coupon use and approver in the issued snapshot.
- Require a distinct refund grant. Reserve the requested amount against
  captured funds less completed and pending refunds; reconcile unknown
  responses before retry. Prefer original tender where supported. Keep
  provider refund, tax correction and physical stock disposition separate.
- Record a waiver only against a positive outstanding balance, capped at
  that balance, with explicit approval, reason and linked reversal history.
  Report separately from discounts, comps, refunds, cash and collections.
  Never infer a tax reduction from a write-off. At close, identify unpaid,
  allocated credit, pending refunds and waived amounts without double counting.
- Keep provider confirmations online. Do not extend offline permissions to
  credit, refunds or waivers without a reviewed exposure and replay policy.
  Exact monetary limits, approval separation, exceptions and closing rules
  remain open; no vendor example supplies these values.

### D43: superadmin compliance field management

Propose a versioned field editor in platform settings (A08). For each field
define a stable key, label, type, permitted values or format, jurisdiction,
applicable document and section, required/conditional status, display order,
effective dates and visibility on print/export. Preview against a sample
document before publishing. Audit creation, changes and retirement.

Superadmins manage definitions; authorized organizations and outlets supply
values within D26/D27. Separate the field definition from tenant values and
the frozen issued-document snapshot. Rust validates required data at issue
(B05); B07 reprints the original version. L03/L05 must retain the applicable
version offline and follow a reviewed policy when it expires. H04 maps only
approved fields to supported statutory interfaces.

Protect legally required fields and calculations from removal or arbitrary
scripts. A platform default change must not silently alter an existing
organization. For mandatory legal changes, establish a reviewed transition
deadline and handling of outdated configurations before publication.
Confirm the applicable statutory rules with a qualified adviser; adding
fields alone does not establish compliance.

### GST and offline document numbering

Indian statutory references reviewed 23 December 2026, not legal sign-off:

- [CBIC CGST Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html):
  where applicable, a tax invoice has a consecutive serial of up to 16
  characters, in one or multiple series, unique for the financial year.
  Use letters, digits, hyphen or slash. Review supplier/GSTIN, date,
  recipient details where required, classification, description, taxable
  value, tax components, place of supply and applicable declarations.
  Determine invoice versus bill of supply and any exceptions per registration.
- [CBIC CGST Rule 48(4)-(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule48_v1.00.html):
  where notified e-invoicing applies, a local serial alone is insufficient.
  Confirm current notifications, exclusions and transaction applicability.
  If required registration cannot be obtained offline, retain an explicitly
  non-issued draft, not a final tax invoice. No D38 deduction on that draft.
  Treat affected offline coverage as a pilot blocker until a lawful process
  is approved; do not silently weaken D39.
- [CGST Act section 15](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html):
  distinguish invoice-recorded discounts from later reductions. Confirm
  effective provisions, credit-note and input-tax implications with an
  adviser. Do not hardcode one GST rate for every venue, item and channel.

**B05/L05 proposal, not a claim about the reference product:** for eligible
offline issuance, centrally assign a distinct series per issuing registration,
financial year and authorized terminal. Ensure serials are unique across the
registration, including online issuance. Illustrative serial `A03/26/000001`;
the UUIDv7 record ID is separate. Advance the local counter atomically with
the issued snapshot, allocation identity and pending sync record. Never
reuse a voided number, renumber on upload or create another invoice on
reprint. Preserve and explain gaps. Reconcile by operation ID and serial;
quarantine conflicts rather than silently merging them.

If a counter is lost, cloned, exhausted, or the fiscal year or effective
rules cannot be established, stop affected issuance and require authorized
recovery or a new series. Preserve pending records. Online-only central
numbering is simpler but cannot meet disconnected finalization on its own.
Obtain qualified review and D44 approval before adopting the series,
rollover, registration mapping and outage exception policy.

## Tax, discounts, and coupons

### Tax settings

- Superadmin publishes versioned, jurisdiction-specific default tax setups,
  intended as starting configurations rather than legal advice.
- A new organization can use the current platform default or configure an
  organization-specific setup.
- A later platform default update applies to new organizations only. Existing
  organizations are not changed silently; the existing setup remains in
  effect.
- An organization owner may explicitly enable outlet-level tax overrides.
  Overrides and changes are audited.
- Tax selection must reflect jurisdiction and applicable rules; arbitrary
  unsupported user formulas are not a substitute for jurisdiction-aware,
  reviewed tax behavior.
- Finalized financial documents preserve the applicable tax configuration,
  calculation inputs, and rounding snapshot. Later changes never rewrite
  historical bills.
- India/GST is the initial market direction. Exact tax treatment, invoice
  presentation, and future VAT/GST jurisdictions require qualified review.

### Discounts and coupons

- The MVP target includes basic manual item/bill discounts and simple coupon
  codes.
- An organization sets a hard maximum discount ceiling. Outlets may apply
  stricter local limits but may not exceed the organization ceiling.
- Organization coupons can be assigned to all or selected outlets. The
  planned rules include validity/expiry and maximum redemption counts.
- Coupon channels and discount stacking are open; do not assume them.
- Manual discounts, coupon eligibility, and tax calculation are separate
  concerns. The backend validates eligibility and performs authoritative
  calculations; high-risk overrides require permission, audit, and possibly
  manager approval.
- Tax treatment of each discount type must be approved by a qualified
  professional; do not encode one generic tax-ordering assumption.

## Orders, KOTs, invoices, and inventory

- Orders, KOTs, invoices/bills, and payments are separate domain records.
- Organization-level invoice and KOT templates/settings can be shared with
  outlets. Safe changes are allowed before finalization/dispatch.
- Finalized invoices are not silently edited: corrections or voids are
  recorded through an approved auditable workflow. Dispatched KOT changes are
  recorded as amendments.
- Billnosh targets restaurant POS bills plus broader invoicing/accounting
  workflows. Broader sales/purchase documents, returns/credit/debit notes,
  customer/supplier balances, and reconciliation are a distinct later phase;
  exact accounting scope is still open.
- Full inventory is a product target: recipe-based theoretical consumption,
  suppliers, purchasing/receiving, stock transfers, central kitchens,
  wastage/adjustments, expiry/batch tracking, forecasting, costing, and
  reporting.
- For recipe-linked items, record theoretical inventory consumption once,
  idempotently, when the invoice is finalized, even if unpaid. KOT dispatch,
  payment, reprint, or split settlement must not cause another deduction.
- Preserve the applicable recipe version and stock movement history. Define
  how to identify invoice lines and prevent duplicates across retries and
  split bills.
- Treatment of preparation or cancellation before invoicing, wastage, voids,
  refunds, invoice corrections, amendments, partial fulfillment, reservation,
  and external orders requires approval. Do not assume physical consumption
  is reversed when an invoice changes; the trigger alone does not determine
  cancellation or waste policy.
- Reference scenarios include equal or item-based bill splits, multiple
  payment methods on one bill, customer dues, cash tender/change, authorized
  waivers, and complimentary bills. These are separate concepts requiring
  independent approval, financial reconciliation, permissions, and audit.
  Complimentary recipe-linked items need explicit treatment consistent with
  the agreed invoice-finalization trigger.

## Data imports and historical sales

These are planned capabilities, not implemented functionality or approval to
start development:

- Plan CSV imports for outlets, employees, and menus for consideration at the
  last stage; final timing and inclusion remain open. Reuse an import workflow where appropriate;
  validate each domain with its own rules and enforce tenant/outlet scope and
  permissions. Do not import passwords or bypass secure employee onboarding.
- Propose upload, column mapping, preview, row-level errors, and explicit
  confirmation for review. File templates, required fields, limits, duplicate
  handling, create/update behavior, permissions, partial failures, retries,
  audit details, secure file handling, and retention remain open.
- Plan migration of historical invoices for consideration at the last stage,
  where an authorized export provides sufficient data; final timing and
  inclusion remain open. Imported invoices are
  read-only historical records and are included in Billnosh reports, not
  newly issued Billnosh invoices. Source formats and access must be verified
  before promising complete migration.
- Preserve source identifiers, outlet association, original invoice number,
  date, status, item and payment details, amounts, tax and discount breakdowns,
  and provenance when available. Do not fabricate missing data or silently
  recalculate historical figures. Mark missing or unresolved values for review.
- Define source-to-outlet mapping, a migration cutoff, duplicate detection,
  cancellations/refunds, totals reconciliation, report inclusion and breakdown
  rules, and handling of incomplete records before implementation. Imports
  must not issue new invoices, create new payments, or consume inventory.
- Menu-item matching suggestions are a product target. Similar names may refer
  to different dishes; suggested matches require review rather than automatic
  merging. Match candidates must stay within authorized scope. Match methods,
  confidence thresholds, and the precise workflow are open. Example response
  metadata, usage metering, and credits are not requirements.

The [restaurant capability baseline](capability-baseline.md) records
the implementation targets and details that need individual approval.

## Additional capability targets and unresolved details

The following are planned for implementation as part of the full product;
their exact behavior, dependencies, stage placement, MVP inclusion, and
acceptance criteria must be approved before work starts:

- **Access and setup:** a complete permission catalogue, protected-action
  approvals, superadmin safeguards, onboarding, and import controls.
- **Menus:** area-specific menus, bulk changes, outlet menu-push progress,
  failures and recovery, plus item-matching suggestions for imports.
- **Service and billing:** table merge/transfer and concurrent access, split
  bills, multi-terminal conflicts, cash/business-day closing, payment
  reconciliation, and receipt or printer failure recovery. Evaluate running
  table summaries and guest counts, held orders, open items/prices, customer
  dues, cash change, waivers, complimentary sales, and tips.
- **Kitchen and channels:** detailed order/KOT transitions, printer failures
  and rerouting, online-order acceptance and timeouts, retries, status mapping,
  and provider failures. Provider functions remain subject to official access
  and supported contracts.
- **Inventory and purchasing:** multi-stage recipes and yields, stock
  closing, negative-stock rules, adjustments and costing; supplier-price
  comparison and invoice extraction also need their source formats,
  integrations, review workflows, and accuracy requirements defined.
- **Restaurant expenses:** evaluate operational expense entry, cash-drawer
  movements, and their relationship to purchasing and accounting. Pilot
  inclusion and stage placement are open; avoid duplicate financial records.
- **Customer experience:** customer loyalty, campaigns, feedback,
  reservations, tokens, and self-service kiosks; the customer ordering website
  is among the discussed channels targeted for the pilot.
  Define permissions, customer-data privacy, consent, and operational flows.
- **Reports and offline:** a report catalogue, historical invoice
  reconciliation and report treatment, offline operations, sync/conflicts,
  supported devices, and recovery. Evaluate cover counts, table turnaround,
  order exceptions, combined-outlet dashboards, data freshness, and
  scheduled report delivery.
- **AI-assisted features:** define the specific use cases, data boundaries,
  privacy, human review, quality criteria, and any provider dependencies.
  No model, vendor, autonomous operation, or external data sharing is approved.

## Delivery plan and provisional effort

**Historical baseline only.** For current planning use the
[delivery forecast](#delivery-forecast) and [task ledger](roadmap.md#execution-ledger).
Do not add these older bands to the new estimates.

No launch date or contributor capacity is set. The user expects product,
design, frontend, backend, and QA roles and plans to use Cursor; team size and
hours/week remain unknown. Estimates below are provisional **team
person-days**, not calendar promises. Cursor does not remove design,
integration, review, QA, security, or approval work. Re-estimate each module
after requirements and wireframes are approved.

| Roadmap stage                    | Scope and exit outcome                                                                                                                                                                               |               Provisional effort |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------: |
| 0. Product discovery             | Restaurant capability/gap matrix; workflows; MVP boundary; decisions; wireframes; validated acceptance criteria                                                                                      |                            10–20 |
| 1–2. Tenant, employees, access   | Platform organization provisioning; secure owner bootstrap; organization/outlet setup; employee accounts; scoped multi-role permissions and audit                                                    |                            35–60 |
| 3. Catalog and menus             | Typed catalog; organization menus; outlet assignment/inheritance/overrides; public-template copy; tax/pricing model; fast POS selection                                                              |                            20–35 |
| 4. Restaurant layout and QR      | Floors/tables/seats, table QR, layout, assignment, and approved QR lifecycle                                                                                                                         |                            10–20 |
| 5. POS and restaurant billing    | Orders; POS billing; taxes/discounts/coupons; payments/receipts; invoice controls; desktop, terminal, tablet and phone POS                                                                           |                            25–45 |
| 6. Kitchen operations            | KOT/KDS; routing; preparation status; invoice/KOT amendment boundaries                                                                                                                               |                            15–25 |
| 7. Customer QR and takeaway      | Customer-facing menu, secure table QR ordering, takeaway, and order tracking                                                                                                                         |                            10–20 |
| 8. Channel integrations          | Adapter framework; then estimate each provider after current API access and conformance testing are available                                                                                        | 10–25 per provider (placeholder) |
| 9. Reporting                     | Permission-scoped sales, tax, employee, discounts, channels, and reconciliation reports                                                                                                              |                            10–20 |
| 10. Desktop/offline              | Offline core POS, printing, sync/conflict/reconciliation; device architecture to be decided                                                                                                          |         20–40 (highly uncertain) |
| 11. Full inventory               | Ingredients/units/recipes; invoice-finalization-triggered consumption; suppliers, purchasing/receiving, multi-outlet stock, central kitchen, transfers, counts, expiry/batches, forecasting, costing |                            40–70 |
| 12. Mobile                       | Phone POS and owner/staff workflows; browser/native delivery and sequencing to be decided                                                                                                            |         20–40 (highly uncertain) |
| 13. Broader invoicing/accounting | Sales/purchase documents, returns/notes, balances, payment reconciliation; exact accounting and statutory scope to be defined                                                                        |                            25–45 |
| Pilot/hardening                  | Security/tenant isolation, finance and inventory reconciliation, accessibility/device testing, restore/operations checks, pilot feedback                                                             |                            15–25 |

These are broad planning bands and may overlap only where teams can work
independently without crossing unapproved dependencies. Do not convert them
into calendar dates until scope, staffing/headcount, hours per week, external
API access, and availability are known. Offline, inventory, and phone POS are pilot
targets, so their stage dependencies and ordering need review; provider
estimates are per provider and depend on access.
The bands do not yet cover the full expanded capability targets, CSV imports,
or historical invoice migration. They are outdated for the expanded scope;
re-estimate after detailed requirements and dependencies are agreed.

## Delivery forecast

**Estimate boundary:** The figures below predate the D41-D43 detail.
Re-estimate A08, B02/B05/B07, P01/P05, R02/R03, L03/L05, S01/S03/S04
and H04 after the field editor, custom terms and financial exceptions are
specified. The existing totals are a baseline, not a revised commitment.

**Planning estimate, 23 December 2026.** Based on the
[execution ledger](roadmap.md#execution-ledger), not vendor claims or an
assumed percentage complete. See the [readiness audit](../../PENDING_REQUIREMENTS.md#execution-readiness-audit).
The clock starts at authorized, staffed kickoff with Stage 0 inputs ready.
No kickoff date, staffing, external lead time or launch commitment exists.
The broad D39 pilot is the commercial prerequisite in this model, not a
smaller counter-only MVP. The internal service milestone is not a live pilot.

### Staffing and calculation

**Capacity status, 23 December 2026:** unconfirmed. Public restaurant
staffing guides recommend matching roles to peak service and using staff
reports. The reference support page advertises onboarding, training and
continuous support. Neither establishes software engineering productivity,
Billnosh headcount or a support commitment. No named team, calendar,
operator availability or historical delivery rate is confirmed.

For scheduling use the balanced scenario below provisionally. Its two
engineers supply **30 focused PD/month in aggregate** only when both have
independent work. For F's first wave, assign F02 to the Rust engineer and
F03 to the UI engineer; one then takes F01. Allow 9 elapsed working days for
that wave, 4 for F04 and 5 for F05: 23 PD, 18 elapsed working days, about
1.2 nominal months before contingency. This is an example, not a start date.

| Capacity evidence required                                                                       | Responsible role and effect                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Named contributors, available hours/week, leave, other work, start date and integration reviewer | Engineering lead replaces nominal availability with actual focused days by skill; a single developer uses lean, not two parallel agents.                                       |
| Design, merchant and finance availability                                                        | Product lead books cashier, waiter, kitchen, stock and closing-manager input for peak and close, plus GST review before A08/B05. Record unavailable review windows separately. |
| Device procurement, partner approval, support coverage and incident ownership                    | Operations records actual dates and reserved staff time; subtract support duty from engineering capacity and add only non-overlapping waits.                                   |
| Accepted effort and elapsed time per task                                                        | Recalculate after F and each integration milestone. Retain the baseline, report variance and update remaining waves rather than equating AI output with extra staff.           |

- **Lean:** one experienced full-stack engineer, one workstream, 15 effective
  engineering days/month. Bring in fractional Rust, device and operations
  specialists when needed. Highest continuity and bottleneck risk.
- **Balanced (recommended):** two full-time engineers covering Rust/data
  and frontend/devices respectively, both able to deliver across layers.
  Two workstreams at 15 days/month each. Use fractional platform/integration
  help within this capacity. One named lead integrates shared changes.
- **AI-assisted accelerated:** three full-time engineers (Rust/finance,
  web/devices, integrations/platform), at most three disjoint workstreams,
  16 effective days/month each. The one-day productivity gain is a planning
  hypothesis, not measured. Cursor can assist with scoped handlers, UI,
  contract consumers and documentation after approval; no autonomous merges.
- All scenarios need a product/restaurant lead, fractional designer and
  qualified security, tax and operations reviewers. These roles supply
  decisions, wireframes, release evidence and sign-off, not extra coding
  capacity. Human owners decide price, legal policy, permissions, supported
  hardware, provider terms and release risk. Review dependencies weekly.
- One PD is one focused engineering day including integration, review,
  applicable existing checks and documentation. Monthly capacity reserves
  time for leave, coordination and support. Assign each wave's largest row
  first to the least-loaded available engineer; sum the longest assigned
  load per wave in sequence. Do not divide total PD by headcount. No
  overlapping stages or assumptions that agents remove sequential work.

### Epic schedule

Durations below are **working days of elapsed engineering time** before
contingency. Divide by 15/15/16 respectively for nominal calendar months.
The last column is the sum of the longest task in each wave with unlimited
staff; a fourth contributor cannot eliminate these dependencies.

| Epic                         | Tasks |  PD | Lean | Balanced | Accelerated | Serial floor |
| ---------------------------- | ----: | --: | ---: | -------: | ----------: | -----------: |
| F Runtime and contracts      |     5 |  23 |   23 |       18 |          14 |           14 |
| A Platform and outlets       |     8 |  59 |   59 |       36 |          33 |           33 |
| E Employee authority         |     4 |  29 |   29 |       23 |          23 |           23 |
| C Catalog                    |     7 |  50 |   50 |       31 |          31 |           31 |
| D Dining                     |     3 |  20 |   20 |       14 |          14 |           14 |
| O Order entry                |     4 |  34 |   34 |       19 |          19 |           19 |
| B Invoicing                  |     7 |  57 |   57 |       42 |          35 |           35 |
| P Payments                   |     5 |  41 |   41 |       29 |          29 |           29 |
| K Kitchen                    |     4 |  29 |   29 |       24 |          24 |           24 |
| Q Direct ordering            |     5 |  36 |   36 |       24 |          24 |           24 |
| I External channels          |     6 |  66 |   66 |       43 |          31 |           31 |
| R Closing and reports        |     4 |  33 |   33 |       18 |          18 |           18 |
| L Offline                    |     7 |  73 |   73 |       47 |          47 |           47 |
| N Stock and recipes          |     6 |  55 |   55 |       33 |          30 |           30 |
| U Procurement and production |     6 |  54 |   54 |       28 |          28 |           28 |
| M Mobile                     |     3 |  30 |   30 |       22 |          22 |           22 |
| G Live operations            |     4 |  38 |   38 |       28 |          20 |           20 |
| S Commercial accounts        |     4 |  33 |   33 |       26 |          26 |           26 |
| H Accounting                 |     4 |  42 |   42 |       33 |          33 |           33 |
| X Extended operations        |    12 | 107 |  107 |       62 |          45 |           41 |
| J Optional migration         |     4 |  34 |   34 |       22 |          20 |           20 |

### Phase and release windows

**Cumulative months from kickoff**, rounded to one decimal. Apply 15-35%
to nominal months for uncertainty in integration, hardware, policy and
rework. Add a separate 1-2 months after G for merchant observation, rollout
and sign-off before commercial operation; carry it forward once. These are
sensitivity bands, not statistical confidence intervals. Phase PD are
incremental; cumulative PD include preceding phases once.

| Phase ending at milestone          | Phase PD | Cumulative PD |      Lean |  Balanced | Accelerated |
| ---------------------------------- | -------: | ------------: | --------: | --------: | ----------: |
| F-A-E: authorized outlet           |      111 |           111 |  8.5-10.0 |   5.9-6.9 |     5.0-5.9 |
| C-D-O-B-P-K: internal service      |      231 |           342 | 26.2-30.8 | 18.1-21.2 |   16.0-18.7 |
| Q-I-R: connected sales and close   |      135 |           477 | 36.6-42.9 | 24.6-28.9 |   21.2-24.9 |
| L-N-U-M-G: broad pilot entry       |      250 |           727 | 55.7-65.4 | 36.7-43.1 |   31.8-37.3 |
| S: first paid release              |       33 |           760 | 59.3-70.4 | 39.7-47.5 |   34.6-41.5 |
| H-X: modeled enterprise scope      |      149 |           909 | 70.7-83.8 | 47.0-56.0 |   40.2-48.1 |
| J: if all modeled imports approved |       34 |           943 | 73.3-86.9 | 48.7-58.0 |   41.7-49.8 |

### What controls delivery

The stage gates make every epic through S sequential. The critical path
within each wave runs through its longest dependency chain: e.g. F02 or
F03 then F04/F05; A01, A04, A06, A07; B01, B04, B05, B06; I01,
I02 or I06, then I03 or I04; L01 or L02, L03, L05, L06; N01, N02
or N03, N04. The serial floor is 442 working days to pilot, 468 to paid
release and 542 through X. Balanced scheduling takes 479, 505 and 600
working days respectively. A third stream mainly helps with platform
setup, billing, independent adapters and operations; it cannot bypass a
missing agreement, finance decision or device capability.

Start provider onboarding, tax review, venue and hardware confirmation
during planning. No provider wait is assumed beyond its need date. Add
unabsorbed delay to the affected milestone and successors; absent access
can block delivery indefinitely. Do not represent unavailable adapters as
finished. The model allows one payment gateway, two named delivery adapters,
one messaging connection, one approved device delivery approach, one initial
jurisdiction and one bounded advisory use case. Additional partners, separate
native stacks, new fiscal regimes, unbounded legacy cleanup or franchise
ownership changes require estimates from their actual contracts. J assumes
one accessible source family. X includes conditional options for sizing,
not a decision to sell them. No separate workforce suite is included.

Reforecast after F, B05, first provider integration and L06 using accepted
row effort, observed throughput, remaining external waits and merchant
feedback. Preserve the baseline and record variances. Commercial release
requires the pilot gate below, resolved financial discrepancies, agreed
support, approved subscription terms, and explicit go-live authorization.

## Proposed detailed development plan

**Planning only:** The user has asked to complete the plan, not to start
development. The steps below describe a proposed delivery approach mapped to
the existing roadmap; they do not approve a new stage sequence, schema, API,
UI, provider, or implementation. Resolve the Stage 10/11 and phone-POS
dependencies and obtain approval before changing the roadmap. The pilot
targets all previously discussed restaurant types and order channels, full
discussed inventory, printing, phone POS, and offline core POS; detailed
coverage and acceptance criteria remain open.

### Planning gate: restaurant workflow and feasibility

- Document the complete opening-to-closing workflow for each supported venue
  and channel, including actor, permissions, exceptions, and handoffs.
- Confirm initial operating systems, browsers, terminals, phone/tablet
  models, printer protocols, and connectivity constraints. Select browser
  versus native delivery only after comparing device and offline needs.
- Verify external provider access, commercial agreements, supported regions,
  order/status/menu/payment capabilities, and dependencies. A channel that
  requires an unavailable provider is a pilot blocker until resolved or the
  user changes scope.
- Define measurable acceptance criteria, usable screen sizes, languages,
  performance targets, required hardware, approvers, and real restaurant
  feedback. Record ownership, staff capacity, costs, and external lead times
  before setting calendar dates.
- Design the order, invoice, payment, KOT, inventory and offline boundaries
  together before committing to billing or synchronization contracts. Obtain
  qualified tax/accounting input on invoice and offline numbering rules.

### Proposed dependency sequence for approval

This is a candidate sequence for discussion, not a change to the roadmap:

1. Complete the planning gate and Stage 0 foundation. In parallel, investigate
   provider access and agree the offline, inventory, device, and invoice
   architecture before their contracts constrain downstream work.
2. Deliver tenant/access foundations (Stages 1–2), followed by catalog
   (Stage 3) then restaurant layout (Stage 4). Earlier parallel stage
   implementation was a suggestion only; the forecast preserves D7.
3. Build an approved end-to-end sales and kitchen slice (Stages 5–6), using
   the agreed invoice, offline, and stock interfaces. Plan phone usability and
   printer integration from the start rather than retrofitting them at release.
4. Extend the slice to customer channels (Stages 7–8) and reporting (Stage 9),
   subject to catalog, permissions, source records, and provider access.
5. Deliver offline capture and replay (Stage 10) against the approved
   financial contract, then inventory consumption and reconciliation (Stage
   11), then device-specific completion (Stage 12). Stage 10 alone is not
   sufficient for pilot release. The split remains subject to approval.
6. Join all required venue, channel, inventory, device, printing, and offline
   capabilities at the pilot release gate. Consider imports at the last
   stage. Broader accounting (Stage 13) has separate scope and placement.

Work may overlap only when prerequisites and module approvals are satisfied.
Before each major module, approve its requirements, workflows, wireframes,
contracts, and acceptance criteria; review its outcome before moving on.

### Step 0: application foundation

- **Scope:** Make the API runnable with approved configuration, health and
  shutdown behavior; establish OpenAPI export/client generation and migration
  workflow. Agree the first design-system primitives and independently
  runnable frontend/backend commands without creating business screens.
- **Inputs:** Approved first endpoint and response, environment and local
  infrastructure requirements, migration policy, design tokens, and error
  handling. Add workers, storage, or sandbox integrations only when needed.
- **Exit:** An approved local setup is reproducible and the selected API
  contract and developer commands work. Document actual capabilities and
  unresolved tooling or environment limits; do not claim business readiness.

### Steps 1–2: platform, organizations, outlets, and access

- **Scope:** Provision an organization and its initial owner, set up outlets,
  individual employees, scoped memberships, multi-role permissions, and audit
  records. Require platform-superadmin MFA when that access is introduced.
- **Inputs:** Owner credential delivery/recovery, MFA enrollment/recovery,
  organization/outlet fields and lifecycles, permission catalogue, protected
  actions, and whether brands or departments are needed.
- **Exit:** Authorized users can reach only permitted organizations/outlets;
  revocation, privileged actions, and audit visibility follow approved rules.
  Complete requirements and UI approval before implementation.

### Step 3: menus and pricing

- **Scope:** Categories, items, variants, modifiers, item availability,
  shortcodes, prices, tax references, organization assignments, outlet
  inheritance/local overrides, and permitted template sharing.
- **Inputs:** Required fields, uniqueness, price precedence, outlet/channel
  availability, effective dates, menu versioning, and approved tax settings.
- **Exit:** One authorized catalog supports the approved sales channels while
  preserving outlet overrides and historical sale snapshots. No external
  provider data silently replaces canonical menu data.

### Step 4: floors and tables

- **Scope:** Authorized areas, tables, layouts, occupancy, staff assignment,
  transfers/merges, and table-token lifecycle where applicable.
- **Inputs:** State transitions, concurrent staff/terminal operations, table
  transfer effects, and QR expiry, rotation, scope, and abuse protection.
- **Exit:** Staff can manage approved dine-in flows without crossing outlet
  boundaries or losing order/table history.

### Steps 5–6: POS, kitchen, billing, and payment

- **Scope:** Order entry on desktop, POS terminals, tablets, and phones;
  kitchen routing/KOT amendments; invoices, receipts, taxes, discounts and
  coupons; permitted payments, corrections, and printer handling.
- **Inputs:** Order/KOT/invoice/payment lifecycles, split bills versus
  multiple payment methods, unpaid bills, refunds, discounts, receipts,
  supported printers, exact-decimal rules, and qualified tax review.
- **Offline and stock dependency:** Approve local authorization, receipt and
  invoice numbering, device failure/retry behavior, recipe-version references,
  and exactly-once invoice-finalization consumption before fixing contracts.
  Never treat a print, KOT, or payment as a second stock trigger.
- **Exit:** An approved dine-in or takeaway journey can create and amend
  orders, route kitchen work, issue a bill, record payment or a due amount
  under approved rules, and preserve audited financial history.

### Steps 7–8: customer and external order channels

- **Scope:** Approved QR and direct ordering, takeaway, restaurant-owned
  online ordering, and discussed external/messaging channels. Preserve each
  source's identity and use isolated provider-specific adapters.
- **Inputs:** Customer privacy and consent, menus/prices by channel, order
  acceptance, availability, cancellation, status mappings, retries,
  reconciliation, and verified access for each external provider.
- **Exit:** Each approved, accessible channel follows the common authorized
  order and kitchen flow while preserving provider-specific state and visible
  failures. Online actions require connectivity and provider confirmation.

### Step 9: reports and business-day controls

- **Scope:** Permission-scoped sales, tax, discounts, payments, outstanding
  bills, cash movements, order sources, staff actions, and outlet summaries.
  Include inventory reports when their underlying data is available.
- **Inputs:** Business-day cutoff, report definitions, rounding and refund
  treatment, cash counting, payment/provider settlement timing, and who can
  close or reopen.
- **Exit:** Approved reports reconcile to their source records and display
  permissions, data freshness, and unresolved variances accurately.

### Steps 10–12: offline, full inventory, and mobile

These are all pilot targets, not permission to assume that the current stage
order satisfies their dependencies.

- **Offline core:** Make approved menu, order, KOT, invoice, cash, and
  printing workflows available on the supported devices during connectivity
  loss. Design local persistence, session/access revocation, device loss,
  unique operation and invoice identities, queueing, retries, conflicts,
  partial failures, recovery, and synchronization.
- **Inventory and purchasing:** Deliver the discussed ingredients,
  conversions, recipes and yields, suppliers, purchasing/receiving,
  locations/transfers, central kitchen, stock counts, adjustments, waste,
  expiry/batches, costing, alerts, and reports. Resolve reservations,
  negative stock, corrections, and split-bill treatment.
- **Cross-cutting invariant:** A finalized invoice, including an unpaid or
  offline invoice, must have an approved, traceable recipe-consumption
  outcome exactly once. Define local record and server reconciliation,
  recipe version, conflict resolution, and stock visibility before promising
  offline stock accuracy; do not silently duplicate consumption.
- **Phone and other devices:** Deliver the full cashier experience on phones
  as well as approved owner/staff views. Decide browser/native implementation,
  printer connectivity, operating-system support, and offline capability per
  device. Keep business behavior consistent with Rust-owned domain rules;
  evaluate how offline execution satisfies that boundary before choosing an
  architecture.
- **Exit:** Supported devices can complete the approved offline core and
  recover safely, and inventory and purchasing reconcile under approved
  workflows. External provider actions remain pending until confirmed.

### Pilot release gate

- Confirm each venue/channel/device in the agreed coverage matrix, including
  provider access and supported printer models. Record any unapproved
  exceptions rather than silently reducing the pilot scope.
- Review tenant isolation, superadmin MFA, access revocation, financial
  reconciliation, stock and offline recovery, observability, incident
  response, backup/restore, privacy, and qualified tax/accounting review.
- Train pilot users and agree support ownership, operating procedures,
  fallback, escalation, rollback, and sign-off responsibilities.
- Unit-test development is deferred. Do not create test cases or test files
  until the user explicitly requests them. Use appropriate existing non-unit
  checks and manual verification, report coverage gaps, and do not claim
  production readiness solely from those checks.

### Last-stage review and later product scope

- Revisit outlet/employee/menu CSV imports and historical invoice migration at
  the last stage; exact inclusion and timing remain a user decision. If
  historical invoices are migrated, retain them read-only in reports without
  creating invoices, payments, KOTs, or stock movements.
- Scope broader accounting and other product targets separately. Do not
  silently include or exclude loyalty, campaigns, reservations, kiosks,
  supplier comparison, invoice extraction, or AI features from the pilot
  without an explicit decision.

## Open decisions and blockers

Resolve each before the affected module is approved:

1. Private-menu access/permission model; public-template reuse terms and
   attribution.
2. Full role and permission catalogue, protected actions, approval thresholds,
   and platform-admin safeguards (including MFA and reason capture).
3. Temporary credential delivery, expiry, one-time use, recovery, and MFA.
4. Tax rules, valid templates, invoice requirements, discount treatment, and
   review by qualified tax professionals for each jurisdiction.
5. Coupon eligible channels, customer limits, stacking, campaign budgets, and
   outlet opt-in/mandatory behavior beyond the agreed hard ceiling and outlet
   targeting.
6. Outlet-level shortcode scope and collisions; menu publication approval
   workflow and effective dates.
7. Provider API access, exact Swiggy/Zomato capabilities, field mappings,
   sync direction, retries, rate limits, and provider approval workflows.
8. Inventory reservation policy, preparation-start signal, negative-stock
   policy, costing method, recipe yields/conversions, count variance, and
   expiry/batch rules.
9. Broader accounting boundary: invoice numbering, estimates/orders/challans,
   purchase invoices, credit/debit notes, ledgers, e-invoicing/filing,
   reconciliation, and retention.
10. Subscription limits, launch scope, support expectations, hosting,
    availability, and privacy/compliance requirements.
11. CSV import formats, permissions, duplicate and update policy, validation,
    partial-failure behavior, and item-matching workflow and thresholds.
12. Historical invoice export formats, migration cutoff, outlet mapping,
    source identity, incomplete records, cancellations/refunds, report
    inclusion, reconciliation, and retention.
13. Launch requirements for split bills, multi-terminal conflicts, cash
    closing, printer failure recovery, online-order acceptance, detailed
    inventory workflows, customer-engagement features, and placement of the
    additional capability targets in the roadmap.
14. Invoice-finalization inventory event, split-bill deduplication, recipe
    version selection, and treatment of preparation/cancellation before
    invoicing, wastage, voids, refunds, and corrections.

## Standard module completion gate

Before a module starts, confirm authorization and document actors, workflows,
wireframes, permissions, domain ownership, data/API contracts, tax/security
review, acceptance criteria and dependencies. Engineering owns routine
decisions; use D44 for material owner approvals. Do not create test cases or
test files until explicitly requested. Validate approved behavior using
appropriate existing checks and report limitations; update docs, demonstrate,
and obtain review before the next stage.

## Public product research

### Provider access and cost evidence

Desk review, 23 December 2026. Public documentation describes potential
capability, **not Billnosh access**. No accounts activated, contracts signed,
prices negotiated or paid vendors selected. The reference pricing page
shows tiered plans billed annually with monthly equivalents; it does not
establish a connector fee or Billnosh price. Record unknown costs as unknown,
not zero. The [pilot matrix](restaurant-operations.md#pilot-evidence-and-acceptance-targets)
is a separate device and operational dependency.

| Work                           | Public evidence and commercial status                                                                                                                                                                                                                                                  | Required before relying on it                                                                                                                                                                                          |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| I03 Zomato                     | [POS overview](https://www.zomato.com/developer/integration/docs/overview/) describes menu, availability, order acceptance/rejection, updates and webhook configuration. Search-index evidence; direct critical-list refresh timed out. No verified fee.                               | Obtain current partner documentation, sandbox, outlet consent, supported writes, event guarantees, certification, fees and settlement data.                                                                            |
| I04 Swiggy                     | Reference material advertises order integration. Direct restaurant POS API access, menu-write parity and price were not verified.                                                                                                                                                      | Obtain written partner scope, onboarding and pricing independently. Consumer ordering APIs are not proof of merchant access.                                                                                           |
| I01-I04 intermediary option    | [UrbanPiper partner route](https://www.urbanpiper.com/partner-with-us) advertises a flat fee; [India Hub](https://www.urbanpiper.com/in/hub) describes scale/volume pricing. Different offers; no applicable written quote.                                                            | Compare partner fee, minimums, supported channels, SLA, exit/data portability and responsibilities. Restaurant marketplace commissions may still apply.                                                                |
| P03/P04 online gateway example | [Razorpay pricing](https://razorpay.com/blog/razorpay-payment-gateway-pricing-explained/) illustrates 2% plus applicable GST for standard domestic processing. INR 100,000 at 2% plus 18% tax on the fee gives INR 2,360. Not a universal UPI, physical terminal or SaaS renewal rate. | [Sandbox and live access differ](https://razorpay.com/docs/payments/dashboard/test-live-modes). Confirm merchant activation, who collects funds, settlement cycle, disputes, refund fees, optional services and taxes. |
| I05/Q05/X08 messaging          | [WhatsApp platform rates](https://business.whatsapp.com/products/platform-pricing#rates) depend on destination, category and current delivery rules. No confirmed Billnosh rate.                                                                                                       | Confirm business onboarding, templates, consent, chargeable deliveries, intermediary markup and opt-out. Messaging access alone is not an ordering integration.                                                        |
| S03 subscriptions              | No recurring-payment agreement established.                                                                                                                                                                                                                                            | Obtain a separate quote for mandates, retries, renewals, cancellations and settlement. Do not assume P03 covers platform billing.                                                                                      |

Recommend obtaining direct channel terms first and pricing an intermediary
in parallel. Direct adapters cost more engineering and maintenance but
preserve control; a hub can reduce integration work at the cost of another
dependency, recurring fees and migration risk. Compare equivalent monthly
volumes: sum amortized setup, fixed/outlet fees, billable orders/messages,
payment processing, hardware/support and applicable taxes. Separate
merchant commissions from costs borne by Billnosh; avoid double counting
bundled charges. Record currency, party paying, quote validity, minimums,
approval owner and production date per provider. D44 applies before any
paid commitment or material data sharing. Unavailable access delays the
affected channel and broad pilot, not foundation work.

The [Phase 1 analysis](../research/COMPETITIVE_ANALYSIS.md) and
[comparison matrix](../research/FEATURE_COMPARISON_MATRIX.md) record the
23 December 2026 review. The proposed first journey is a discovery aid, not
a narrower pilot or approval to begin Stage 0.

Public integration pages reviewed 21 December 2026; they are not a complete
provider specification and do not establish API access:

- [Zomato POS integration critical feature list](https://www.zomato.com/developer/integration/docs/getting-started/critical-feature-list/)
- [Zomato add-menu integration guidance](https://www.zomato.com/developer/integration/docs/getting-started/development-for-integration/menu-integration-flow/add-menu/)
- [Zomato Restaurant Partner app](https://play.google.com/store/apps/details?id=com.application.services.partner&hl=en)
