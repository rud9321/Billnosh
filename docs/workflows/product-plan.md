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
- **Open**: do not make an implementation assumption; obtain a decision.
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
details, MFA, credential recovery, and temporary-credential delivery still
need security design before implementation.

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
  "variants": [
    { "name": "Full", "price": { "amount": "250.00", "currency": "INR" } }
  ],
  "modifier_groups": [
    {
      "name": "Extras",
      "options": [
        { "name": "Extra paneer", "price": { "amount": "50.00", "currency": "INR" } }
      ]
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

The first device targets are desktop/touchscreen terminals and tablets.
Owner/staff pages should be mobile-friendly; a complete cashier POS on phones
is a later target. Adapt the layout to the device while preserving the same
core workflow. Define Billnosh's own usability and performance acceptance
criteria.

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
- For recipe-linked items, record inventory consumption when order items are
  confirmed/fired to KOT. Apply it once, idempotently; payment, reprint, or
  split settlement must not cause another deduction.
- If an item is cancelled before preparation, use an explicit compensating
  stock movement. If preparation has started, record the relevant wastage;
  do not represent consumed stock as returned. Preserve the recipe version
  used for the order.
- The exact moment preparation starts, reservation behavior, and rules for
  order changes, KOT amendments, partial fulfillment, and external orders
  require workflow design. This plan records the selected trigger, not a
  complete state machine.

## Data imports and historical sales

These are planned capabilities, not implemented functionality or approval to
start development:

- Support CSV imports for outlets, employees, and menus, aligned with their
  respective roadmap stages. Reuse an import workflow where appropriate;
  validate each domain with its own rules and enforce tenant/outlet scope and
  permissions. Do not import passwords or bypass secure employee onboarding.
- Propose upload, column mapping, preview, row-level errors, and explicit
  confirmation for review. File templates, required fields, limits, duplicate
  handling, create/update behavior, permissions, partial failures, retries,
  audit details, secure file handling, and retention remain open.
- Support migration of historical invoices from a previous restaurant system
  where an authorized export provides sufficient data. Imported invoices are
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
  reconciliation, and receipt or printer failure recovery.
- **Kitchen and channels:** detailed order/KOT transitions, printer failures
  and rerouting, online-order acceptance and timeouts, retries, status mapping,
  and provider failures. Provider functions remain subject to official access
  and supported contracts.
- **Inventory and purchasing:** multi-stage recipes and yields, stock
  closing, negative-stock rules, adjustments and costing; supplier-price
  comparison and invoice extraction also need their source formats,
  integrations, review workflows, and accuracy requirements defined.
- **Customer experience:** customer loyalty, campaigns, feedback,
  reservations, tokens, self-service kiosks, and a customer ordering website.
  Define permissions, customer-data privacy, consent, and operational flows.
- **Reports and offline:** a report catalogue, historical invoice
  reconciliation and report treatment, offline operations, sync/conflicts,
  supported devices, and recovery.
- **AI-assisted features:** define the specific use cases, data boundaries,
  privacy, human review, quality criteria, and any provider dependencies.
  No model, vendor, autonomous operation, or external data sharing is approved.

## Delivery plan and provisional effort

No launch date or contributor capacity is set. The user expects product,
design, frontend, backend, and QA roles and plans to use Cursor; team size and
hours/week remain unknown. Estimates below are provisional **team
person-days**, not calendar promises. Cursor does not remove design,
integration, review, QA, security, or approval work. Re-estimate each module
after requirements and wireframes are approved.

| Roadmap stage | Scope and exit outcome | Provisional effort |
|---|---|---:|
| 0. Product discovery | Restaurant capability/gap matrix; workflows; MVP boundary; decisions; wireframes; validated acceptance criteria | 10–20 |
| 1–2. Tenant, employees, access | Platform organization provisioning; secure owner bootstrap; organization/outlet setup; employee accounts; scoped multi-role permissions and audit | 35–60 |
| 3. Catalog and menus | Typed catalog; organization menus; outlet assignment/inheritance/overrides; public-template copy; tax/pricing model; fast POS selection | 20–35 |
| 4. Restaurant layout and QR | Floors/tables/seats, table QR, layout, assignment, and approved QR lifecycle | 10–20 |
| 5. POS and restaurant billing | Orders; POS billing; taxes/discounts/coupons; payments/receipts; invoice controls; responsive desktop/tablet POS | 25–45 |
| 6. Kitchen operations | KOT/KDS; routing; preparation status; invoice/KOT amendment boundaries; confirmed-to-KOT event contract | 15–25 |
| 7. Customer QR and takeaway | Customer-facing menu, secure table QR ordering, takeaway, and order tracking | 10–20 |
| 8. Channel integrations | Adapter framework; then estimate each provider after current API access and conformance testing are available | 10–25 per provider (placeholder) |
| 9. Reporting | Permission-scoped sales, tax, employee, discounts, channels, and reconciliation reports | 10–20 |
| 10. Desktop/offline | Tauri, SQLite, printing, sync/conflict/reconciliation after online flows stabilize | 20–40 (later; highly uncertain) |
| 11. Full inventory | Ingredients/units/recipes; KOT-triggered consumption; suppliers, purchasing/receiving, multi-outlet stock, central kitchen, transfers, counts, expiry/batches, forecasting, costing | 40–70 |
| 12. Mobile | React Native/Expo owner/staff app using approved backend contracts | 20–40 (later; highly uncertain) |
| 13. Broader invoicing/accounting | Sales/purchase documents, returns/notes, balances, payment reconciliation; exact accounting and statutory scope to be defined | 25–45 |
| Pilot/hardening | Security/tenant isolation, finance and inventory reconciliation, accessibility/device testing, restore/operations checks, pilot feedback | 15–25 |

These are broad planning bands and may overlap only where teams can work
independently without crossing unapproved dependencies. Do not convert them
into calendar dates until scope, staffing/headcount, hours per week, external
API access, and availability are known. Stages 10 and 12 are later tracks;
provider estimates are per provider and depend on access.
The bands do not yet cover the full expanded capability targets, CSV imports,
or historical invoice migration. They are outdated for the expanded scope;
re-estimate after detailed requirements and dependencies are agreed.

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

## Standard module completion gate

Before a module starts, obtain approval for scope, actors, workflows,
wireframes, permissions, domain ownership, data/API contracts, tax/security
review, acceptance criteria, and dependencies. Do not create test cases or
test files until explicitly requested. Validate approved behavior using
appropriate existing checks and report limitations; update docs, demonstrate,
and obtain review before the next stage.

## Public product research

Public integration pages reviewed 21 December 2026; they are not a complete
provider specification and do not establish API access:

- [Zomato POS integration critical feature list](https://www.zomato.com/developer/integration/docs/getting-started/critical-feature-list/)
- [Zomato add-menu integration guidance](https://www.zomato.com/developer/integration/docs/getting-started/development-for-integration/menu-integration-flow/add-menu/)
- [Zomato Restaurant Partner app](https://play.google.com/store/apps/details?id=com.application.services.partner&hl=en)

