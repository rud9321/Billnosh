# Billnosh: Pending Requirements and Development Decisions

**Planning snapshot: updated 23 December 2026.** This is a self-contained checklist of
what still needs discussion, definition, approval, or implementation. An
unchecked item is not an approved solution, schema, API contract, or
instruction to start development. Some items are questions to resolve; others
are agreed capabilities whose detailed behavior and implementation are pending.

## 1. How to read this document

- **Current state:** Billnosh is a monorepo scaffold. The web page is empty, the API and worker do not serve traffic, and there is no business schema, authentication, POS, or inventory implementation.
- **Product direction:** Billnosh is a multi-tenant restaurant operations and POS SaaS. An organization, also called a business or tenant, owns one or more outlets.
- **Stack:** Next.js, React, TypeScript, and Tailwind power the planned web frontend; Rust, Axum, Tokio, and SQLx power the planned modular-monolith backend; PostgreSQL is primary storage and Valkey supports shared services.
- **Infrastructure:** pnpm, Turborepo, and Cargo manage the monorepo; Docker Compose supports local services. Caddy, desktop/offline support, and mobile apps are not yet configured.
- **Implementation status:** Every business capability described below remains unimplemented, including those whose high-level direction is already agreed.
- **Decision status:** A stated agreement is binding direction; a checkbox describes something still to specify, approve, or build. Example names and candidate data fields are not final designs.
- **Approval:** The pilot targets in D39 do not approve a module's detailed behavior or authorize implementation. Other full-product targets are not automatically included in the pilot.
- **Order:** Follow the current Stage 0–13 roadmap. Agree placement for additional targets before development, and do not reorder stages without approval.
- **Documents:** This checklist summarizes the current plan; when a decision is made, update the existing product plan and decision register as well as this checklist so they remain consistent.
- **Detailed development plan:** See the [proposed development plan](docs/workflows/product-plan.md#proposed-detailed-development-plan) for stage scope, dependencies, exit outcomes, and the pilot release gate. It is planning only; implementation has not been authorized.
- **Development:** Reuse existing code where appropriate, avoid unnecessary abstractions and files, and do not create test cases or test files until explicitly requested.
- **Scope exclusions:** Attendance, staff shifts, leave, and payroll are not in the current employee-management scope. Seat/chair QR remains a later decision.
- **External dependencies:** Provider integrations require verified access, commercial agreements where applicable, and supported capabilities; do not assume any provider supplies a particular API.
- **Reference workflows:** The user-supplied analysis is summarized in [restaurant workflows](docs/workflows/restaurant-operations.md), including scenarios, reported tutorial positions, external dependencies, and unverified commercial claims. These notes do not automatically approve a design or integration.
- **Additional video notes:** A second user-supplied note adds POS, payment, expenses, purchasing, dashboard, and access scenarios. The notes describe multiple demonstrations and recommendations, not independently verified video content or approved Billnosh behavior; their detailed scenarios are in the same workflow guide.
- **Public reference review:** Public product pages and operational guides reviewed on 23 December 2026 inform the scenarios below. They describe another product and may be promotional, incomplete, version-dependent, or different from Billnosh; they do not prove an integration, approve a requirement, or resolve missing implementation details.

## Owner approval queue

Apply [D44](docs/architecture/decisions.md#decision-authority) throughout
this checklist. Unchecked items are not automatically owner decisions.
Engineering resolves routine choices independently. The entries below are
decision boundaries, not requests for immediate approval. Confirmed D41-D43
remain in force. Continue independent authorized work.

| Status            | Material decision still open                                                                                  | Affected work and latest safe point                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Approval required | Actual commercial terms, charging basis, trial conversion, grace and suspension policy                        | A07 only where onboarding depends on limits; S01/S03/S04 before activating terms. Does not block designing the editor. |
| Approval required | Credit exposure, consequential refund and waiver limits, financial exceptions and day-close policy            | B02/P01/P04/P05/R03 before enforcing those policies; preserve D29/D42.                                                 |
| Approval required | Legally significant GST, numbering, offline issuance and statutory transition policies, with qualified review | A08/B01/B05/L05/H04 before adopting the affected rules; D43 field management is confirmed.                             |
| Approval required | Provider contracts, paid connectors and material data-sharing obligations                                     | P03/I03-I05/S03/X11 before committing spend or data; capability review can proceed.                                    |
| Approval required | Material hosting costs, availability, retention, recovery and customer support commitments                    | G01/G03/G04/S02 before contracting or promising service levels.                                                        |

When an entry becomes actionable, attach the recommendation, alternative,
scope, effort, recurring cost, operational complexity, long-term impact and
cost of delay. Record the dated outcome and decision reference when resolved.
Add new material trade-offs here as they arise; never infer consent.

## 2. First decisions needed before development

**23 December 2026 evidence update:** desk research is complete for the
following planning pass, not for field validation. Keep the corresponding
items open until evidence exists:

- [Pilot devices, venue journeys and measurable gates](docs/workflows/restaurant-operations.md#pilot-evidence-and-acceptance-targets): candidate hardware and target timings, no signed compatibility matrix.
- [Provider access and costs](docs/workflows/product-plan.md#provider-access-and-cost-evidence): public capabilities and estimates only; contracts and quotes outstanding.
- [Financial controls](docs/workflows/product-plan.md#financial-control-recommendations) and [offline GST numbering](docs/workflows/product-plan.md#gst-and-offline-document-numbering): proposed safeguards pending owner and professional review.
- [Capacity](docs/workflows/product-plan.md#staffing-and-calculation): role-based forecast, not confirmed staffing or dates.
- [Authentication](docs/security/README.md#authentication-d10-d22): D10/D22/D40 remain binding; no authentication service is implemented.

- [x] **Phase 1 initial desk review:** Record [market findings](docs/research/COMPETITIVE_ANALYSIS.md) and the [source-linked comparison](docs/research/FEATURE_COMPARISON_MATRIX.md). No hands-on product verification, pricing approval, or authorization to develop is implied.
- [ ] **Phase 2 discovery:** Validate the proposed counter and multi-round table journeys with operators, then document differences for every target venue/channel. Capture peak workload, device and printer failures, payment uncertainty, duplicate orders, stock variance and close-of-day exceptions. Record the responsible role, recovery action and measurable outcome for each.
- [ ] **Commercial evidence:** Compare direct versus intermediary integration terms and total outlet costs, including onboarding, devices, processing, support and recurring charges. Keep subscription pricing and contractual commitments open until reviewed.
- [x] **Pilot direction:** Target all previously discussed restaurant types and order channels, full discussed inventory, printing, and mobile phones, desktops, POS terminals, and tablets, including full cashier POS on phones. Support core POS offline: menus, orders, KOTs, invoices, cash, and printing. Consider imports at the last stage; decide their final timing and inclusion later.
- [ ] **Pilot detail:** Define the exact workflows, outlet scale, supported browsers/devices and printer models, service coverage, and acceptance criteria for those broad targets; validate external provider access.
- [ ] **Brands and departments:** Decide whether an organization needs multiple brands or operational departments, their relationships to outlets, menus, staff, reports, and authorization, and their stage placement. The existing business-as-tenant and outlet scopes remain unchanged unless explicitly revised.
- [ ] **Venue differences:** Define how restaurants, cafes, cloud kitchens, food courts, sweet shops, bars, bakeries, and the other discussed venue types differ in tax, menu, service, and permissions rules.
- [ ] **Pilot workflow:** Describe a complete working day from opening the outlet through taking orders, kitchen preparation, payment, closing, and reconciliation.
- [ ] **Launch dependencies:** Define provider agreements, supported printing hardware, the inventory/offline dependency and rollout sequence, and the later decision on CSV and historical imports. A provider-dependent channel cannot operate without its external access.
- [ ] **Video-derived pilot choices:** Decide whether area-restricted staff access, open items/prices, complimentary bills, customer dues, split bills, part payments, cover counts, expenses, and cash-drawer operations are needed in the pilot.
- [ ] **People and schedule:** Confirm contributors, their roles, capacity and hours per week, target date, holidays, and external dependencies before proposing calendar dates.
- [ ] **Estimates:** Calibrate the [task-based forecast](docs/workflows/product-plan.md#delivery-forecast) against actual staffing, provider lead times, devices and approved scope. The older bands are historical only.
- [ ] **Acceptance:** Define measurable outcomes, critical user journeys, device coverage, accessibility, speed targets, and who approves each module.
- [ ] **Reference limitations:** Confirm what public material cannot settle for Billnosh: pilot scope, tenant model, initial owner bootstrap, superadmin safeguards, authentication/session policy, exact contracts and migrations, hosting, and provider access.
- [ ] **Wireframes:** Agree the design and approval process for each screen before UI implementation.
- [ ] **Research verification:** Validate operational workflows, device behavior, tax obligations, and external provider contracts using current authoritative information and real restaurant feedback.
- [ ] **Sequence clarification:** Proposed D7-compatible split: agree the financial/stock contract before B05, deliver offline capture and replay in Stage 10 and reconcile consumption in Stage 11. Approve the boundary before billing; do not claim stock accuracy at Stage 10.
- [ ] **Additional target placement:** Assign loyalty, campaigns, feedback, reservations, tokens, kiosks, ordering website, supplier-price comparison, invoice extraction, and AI-assisted features to approved stages.

## 3. Stage 0: Application foundation and design

- [ ] **API startup:** Define the minimum runnable Rust API, configuration, local startup, health behavior, error reporting, and shutdown behavior.
- [ ] **Worker startup:** Define when a worker becomes necessary, its process lifecycle, configuration, and operational health checks.
- [ ] **Local development:** Confirm independent frontend/backend workflows, environment setup, service readiness, and required developer commands.
- [ ] **Local dependencies:** Decide when synthetic seed data, local file storage, worker execution, and a payment-provider sandbox become necessary; document actual setup and avoid requiring unimplemented services.
- [ ] **First migrations:** Agree when database migrations begin and how migration review, deployment, compatibility, and recovery are handled.
- [ ] **OpenAPI:** Define the first approved endpoint and the process for generating the API contract and TypeScript client.
- [ ] **Design system:** Agree brand, typography, colors, spacing, shared components, and accessibility requirements without building unapproved screens.
- [ ] **UI states:** Specify loading, empty, validation, network failure, access-denied, recovery, and confirmation behavior for each approved flow.
- [ ] **Languages:** Decide launch languages, date/time and currency presentation, translation ownership, and support for regional scripts.
- [ ] **Device baseline:** Identify browser versions, touchscreen terminals, tablets, screen sizes, printers, and other hardware to support initially.
- [ ] **Verification without new tests:** Decide permitted existing checks and manual validation for each approved stage; document coverage gaps and release risks. Skip unit-test development and do not create test cases or test files until explicitly requested.
- [ ] **Speed target:** Define measurable POS response and common-task targets rather than assuming a particular number of clicks.

## 4. Stages 1–2: Platform, organizations, outlets, and access

### 4.1 Platform administration and organization provisioning

**Agreed:** A platform superadmin or authorized platform admin provisions an organization and its initial owner. Superadmin access is persistent, cross-organization, and audited.

- [ ] **Platform roles:** Define the difference between superadmin and other platform admins, their grants, and who can create or revoke them.
- [ ] **Provisioning fields:** Decide the required organization name, contact, legal and tax details, location, status, and initial owner information.
- [ ] **Provisioning lifecycle:** Define draft, active, suspended, reactivated, closed, and deletion behavior, including the effect on outlets and users.
- [ ] **Initial owner:** Define how the platform identifies the individual owner, prevents duplicate identities, and handles an existing account.
- [ ] **Owner credentials:** Decide secure delivery, expiry, replacement, reissue, and failed or unused temporary-credential behavior.
- [ ] **Setup-link proposal:** Evaluate an emailed one-time owner setup link, including identity verification, expiration, replay prevention, delivery failure, and recovery. Confirm whether it is compatible with or changes the agreed temporary-credential and mandatory-replacement flow; it is not approved.
- [ ] **Owner setup:** Specify the order and required fields for organization profile, tax choice, outlets, policies, employees, and menus.
- [ ] **Ownership change:** Decide whether and how ownership transfers, multiple owners, owner removal, and recovery work.
- [ ] **Privileged access safeguards:** Define MFA, reason capture, alerts, support procedures, and who can review cross-tenant activity.
- [ ] **Superadmin MFA:** MFA is required for platform superadmins when their access is introduced. Define enrollment, enforcement, recovery, revocation, and any additional privileged-account scope before implementation.
- [ ] **Audit detail:** Specify which reads and changes are recorded, actor, scope, timestamp, reason, retention, and audit-log access.
- [ ] **Candidate data:** Agree organization, owner membership, provisioning invitation, status history, and audit relationships before defining a schema.

### 4.2 Outlets and organization settings

**Agreed:** Organizations create outlets and manage shared settings; authorized employees operate only within their assigned scope.

- [ ] **Outlet profile:** Define mandatory name, address, contact information, timezone, operating hours, service types, and registration details.
- [ ] **Outlet lifecycle:** Decide creation, activation, suspension, closure, reopening, transfer, and historical data retention.
- [ ] **Hours and business day:** Specify overnight hours, holidays, temporary closure, business-day boundaries, and manual closing.
- [ ] **Settings inheritance:** List which settings are organization-wide, outlet-specific, inherited, or eligible for an owner-enabled override.
- [ ] **Change effects:** Define what happens to open orders, employees, menus, devices, and integrations when an outlet is disabled or changed.
- [ ] **Candidate data:** Define outlet ownership, profile, operational hours, status history, configuration inheritance, and organization references.

### 4.3 Identity, sign-in, and account recovery

**Agreed:** Authentication is planned in Rust with session cookies; individual users must not share an organization login.

- [ ] **Identity fields:** Decide allowed identifiers, verification, uniqueness across organizations, and how an existing person joins another organization.
- [ ] **Sign-in:** Define initial login, password change, account lockout, error messages, and handling of disabled accounts.
- [ ] **POS sign-in reference:** Evaluate staff-specific ID/mobile and password entry, numeric PIN-pad interaction, and local language support; authentication security and any PIN use remain undecided.
- [ ] **Session policy:** Decide session lifetime, rotation, concurrent sessions, device management, logout, and immediate revocation.
- [ ] **Credential recovery:** Define verification, expiry, delivery, recovery, reissue, and support escalation.
- [ ] **Security controls:** Specify MFA, CSRF protection, rate limits, brute-force protection, and privileged-account requirements.
- [ ] **Candidate data:** Define identity, credentials, sessions, invitation or bootstrap records, and audit relationships without storing plain credentials.

### 4.4 Employees, memberships, roles, and permissions

**Agreed:** A person can hold multiple roles at organization and assigned-outlet scopes. Grants combine; organization restrictions take precedence.

- [ ] **Employee profile:** Agree required and optional staff fields, contact visibility, employee identifier, and duplicate identity rules.
- [ ] **Invitation:** Define who can invite employees, how invitations expire, how existing users accept them, and what happens on failure.
- [ ] **Assignments:** Specify one or many outlet memberships, effective dates, transfer, removal, and visibility across outlets.
- [ ] **Area restrictions:** Decide whether billers and other staff can be restricted to selected dining areas or tables within an assigned outlet, and how such restrictions affect order search, billing, reports, transfers, and reassignment.
- [ ] **Outlet switching:** Define the switcher behavior, the active outlet context, and what happens to open work when access is revoked.
- [ ] **Role templates:** Approve responsibilities and default grants for owner, administrator, accountant, manager, cashier, waiter, kitchen staff, and inventory roles.
- [ ] **Role separation:** Evaluate separate order/KOT, settlement, discount approval, refund, tax administration, report, and user-management grants; decide delegation, approval identity, revocation, and how shared terminals maintain individual attribution.
- [ ] **Custom roles:** Decide who can create, edit, duplicate, assign, and revoke roles, and how changes affect existing sessions.
- [ ] **Permission catalogue:** Specify read, create, update, delete, export, approve, and administration capabilities for every relevant module.
- [ ] **High-risk actions:** Define who can approve discounts, refunds, invoice corrections, tax changes, stock adjustments, imports, and permission changes.
- [ ] **Individual limits:** Define whether individual staff discount limits apply beneath organization and outlet ceilings, and who may authorize item removal, tax changes, drawer access, and day closing.
- [ ] **Policy precedence:** Specify evaluation of multiple role grants, organization restrictions, outlet restrictions, and protected actions.
- [ ] **Offboarding:** Define deactivation, reassignment, session revocation, historical attribution, and account reactivation.
- [ ] **Candidate data:** Agree users, employee profiles, organization memberships, outlet assignments, roles, grants, restrictions, and audit records.

### 4.5 Subscription and platform commercial rules

- [x] **D41 direction:** Platform superadmin pricing creation and management screen, custom subscriptions and trials. See the [policy handoff](docs/workflows/product-plan.md#commercial-financial-and-compliance-policies).
- [ ] **Commercial terms:** Specify billing units, currencies, intervals, organization-specific pricing, eligibility, trial length, extensions, consent to conversion, renewal, proration and existing subscriptions at price changes.
- [ ] **Limits:** Decide whether limits apply to organizations, outlets, employees, terminals, integrations, storage, or features.
- [ ] **Entitlements and branding:** Decide if plan entitlements, tenant branding, brand-level settings, or usage metering are needed and how they relate to tenant/outlet scope; do not introduce a feature-flag or billing system without an approved need.
- [ ] **Enforcement:** Specify warnings, failed payments, suspension, grace periods, restoration, and treatment of existing restaurant data.
- [ ] **Administration:** Define platform and organization permissions, invoices, reporting, and audit for subscription changes.
- [ ] **Candidate data:** Define plan versions, subscriptions, entitlements, usage if needed, and payment references.

## 5. Stage 3: Menu, catalog, pricing, and sharing

### 5.1 Menu and item data

**Agreed:** The catalog is typed and provider-neutral. Organization menus can be assigned to outlets; outlet-local items and explicit overrides are preserved.

- [ ] **Menu hierarchy:** Specify menus, categories, subcategories, ordering, activation, archiving, and item placement in multiple menus.
- [ ] **Item identity:** Define name, description, item identifier, SKU/PLU, shortcode, lifecycle, search terms, and uniqueness rules.
- [ ] **Classification:** Decide item types, vegetarian or other dietary labels, tax classification, applicable regions, and required fields.
- [ ] **Channel selection and exemptions:** Define item availability for dine-in, pickup, and delivery and any permitted tax exemption, its evidence, authorization, effective dates, and qualified review; never assume a tax-exemption checkbox is legally sufficient.
- [ ] **Portion and units:** Define serving size, unit, quantity precision, and how serving size differs from order quantity and ingredient quantity.
- [ ] **Variants:** Define size or portion variants, prices, availability, identifiers, item-level defaults, and variant change effects.
- [ ] **Modifier groups:** Decide required or optional groups, minimum/maximum selections, option prices, defaults, ordering, and unavailable options.
- [ ] **Combos:** Define component choices, price treatment, substitutions, kitchen routing, and recipe linkage when combo support is specified.
- [ ] **Media:** Decide image formats, limits, ownership, permissions, fallback images, and channel-specific requirements.
- [ ] **Preparation:** Specify stations, preparation-time data, instructions, item notes, and routing overrides.
- [ ] **Availability:** Define item and variant on/off state, schedules, timezones, out-of-stock behavior, and channel-specific visibility.
- [ ] **Pricing:** Define organization, outlet, menu, area, variant, and channel price relationships and precedence.
- [ ] **Menu examples:** Review separately priced variants, add-ons, preparation notes, and dine-in/takeaway/online price differences; determine required fields and precedence.
- [ ] **Price history:** Decide effective times, approval, concurrent updates, and how orders retain the price selected at sale.
- [ ] **Shortcodes:** Decide assignment, uniqueness scope, collision handling, shortcuts, inactive items, and permitted outlet overrides.
- [ ] **Shortcut formats:** Evaluate numeric and alphabetic codes and more than one code per item, including normalization and collision checks across all permitted codes; the source example of two is not an approved limit.
- [ ] **Tax linkage:** Define how an item points to an approved tax configuration without embedding universal tax assumptions in catalog identity.
- [ ] **Recipe linkage:** Define versioned links between items, variants, modifiers, combos, and inventory recipes.
- [ ] **Candidate data:** Agree the fields, relationships, constraints, lifecycle, historical versions, and validation rules before creating catalog schema or APIs.

### 5.2 Organization menus, outlet overrides, and sharing

**Agreed:** Organization updates propagate to inherited items. Explicit outlet overrides and outlet-local products remain. Public/shared menu imports are independent copies.

- [ ] **Assignments:** Decide how an organization selects all or specific outlets and handles outlets added after an assignment.
- [ ] **Inheritance:** Specify which fields propagate, when changes take effect, and how an outlet can identify inherited values.
- [ ] **Overrides:** List fields outlets may override, who enables them, what happens when an override is removed, and how conflicts are shown.
- [ ] **Bulk changes:** Define selection, preview, permission, scheduling, partial failures, recovery, and audit for bulk edits.
- [ ] **Menu push:** Define per-outlet progress, success/failure visibility, retries, and handling of offline or unavailable outlets.
- [ ] **Area menus:** Decide how dining areas select menus and prices, and what happens when a table or order moves between areas.
- [ ] **Area menu changes:** Define whether changing an area's menu or price affects existing orders, scheduled prices, unavailable items, customer-visible menus, and outlet overrides; preserve approved financial snapshots.
- [ ] **Public templates:** Define sharing eligibility, visible fields, reuse terms, attribution if any, ownership, and revocation behavior.
- [ ] **Private templates:** Define a future permission or consent workflow; until approved, deny cross-organization access.
- [ ] **Customer publication:** Define separate publication controls for customer QR, ordering website, and supported external channels.
- [ ] **Copy semantics:** Define what categories, items, variants, prices, images, recipes, and references are copied or excluded without creating a live link.

## 6. CSV imports and menu-item matching

**Agreed direction:** Plan CSV imports for outlets, employees, and menus, but consider them at the last stage; final timing and inclusion remain open. Matching suggestions are a product target; they must not silently merge items.

- [ ] **Templates:** Define the approved columns, required fields, sample values, character encoding, delimiters, and file-size limits for each import type.
- [ ] **Permissions:** Decide who can upload, preview, map, confirm, retry, and view import results for each organization or outlet.
- [ ] **Upload security:** Define file validation, storage, encryption, access, retention, deletion, and protection against unsafe spreadsheet content.
- [ ] **Column mapping:** Decide whether mappings are manual, saved, reusable, or versioned, and how unmapped columns are handled.
- [ ] **Preview and errors:** Define row-level validation, duplicate warnings, readable errors, corrections, and user confirmation before committing.
- [ ] **Duplicate policy:** Decide how to identify existing outlets, employees, categories, items, variants, and ambiguous records.
- [ ] **Create versus update:** Decide whether each import only creates records or may update existing ones, including override and audit behavior.
- [ ] **Partial failures:** Decide all-or-nothing versus accepted rows, retry behavior, resumability, and how to prevent duplicate operations.
- [ ] **Employee safety:** Decide role and outlet assignment validation and secure invitations; do not import passwords or bypass onboarding.
- [ ] **Menu relationships:** Define how CSV files represent categories, variants, modifiers, prices, schedules, and outlet assignments.
- [ ] **Suggested matches:** Define matching inputs, authorized candidate scope, review screens, alternatives, confidence meaning, and human confirmation.
- [ ] **Ambiguous matches:** Decide how to handle similar names that may describe different dishes; never auto-merge based solely on a suggestion.
- [ ] **Import history:** Define source, actor, organization, outlet, timestamps, mapping version, results, errors, and audit retention.
- [ ] **Example metadata:** Decide whether pagination or request metadata is needed; sample usage metering and credits are not approved requirements.

## 7. Stage 4: Floors, tables, seats, and QR

- [ ] **Floor plan:** Define floors, areas, tables, shape, position, capacity, labels, and who can edit layout.
- [ ] **Live table summary:** Decide which authorized users can see table start time, item count, running amount, assigned staff, and guest/cover count, and how summaries refresh or indicate stale data.
- [ ] **Table states:** Define available, occupied, reserved, cleaning, and other states only after agreeing which are needed.
- [ ] **Assignments:** Decide waiter responsibility, multiple staff, reassignment, and permitted actions by table.
- [ ] **Concurrency:** Define how multiple terminals handle simultaneous table selection, transfer, merge, or updates.
- [ ] **Merge and transfer:** Specify effects on orders, items, KOTs, invoices, payment splits, permissions, and audit history.
- [ ] **Table QR:** Define creation, printing, access to the correct outlet/table, rotation, expiry, revocation, and misuse protection.
- [ ] **Seat/chair QR:** Decide whether and when seat-specific QR is needed and how it relates to an order and table.
- [ ] **Candidate data:** Define layout, areas, table identity, seat relationships, assignments, QR token records, and lifecycle history.

## 8. Stage 5: POS, orders, tax, bills, and payments

### 8.1 Fast POS and order entry

**Agreed:** D32/D39 cover desktop/touch terminals, tablets and full cashier POS on phones, with keyboard operation where available, touch controls and item shortcodes.

- [ ] **Screen workflow:** Approve layouts for categories, search, item grid, modifiers, quantity, cart, table, customer, payment, and shortcuts.
- [ ] **Item selection:** Define search behavior, favorites, recent items, disabled or out-of-stock items, and shortcode collisions.
- [ ] **Cart changes:** Specify item additions, notes, variant changes, quantity edits, removal, cancellation, and permissions.
- [ ] **Bulk quantity and notes:** Define direct quantity entry, validation and precision, separate order-level comments and item-level preparation notes, and what the kitchen receives.
- [ ] **Open items and prices:** Decide if authorized staff can add a non-catalog item or override a catalog item's price; define naming, tax classification, limits, reasons, approval, reporting, kitchen routing, and inventory treatment.
- [ ] **Held orders:** Define whether an order or draft bill can be held, retrieved, transferred, expired, or cancelled, and distinguish holding from invoice finalization and payment.
- [ ] **Order lookup:** Define searching by order, bill, or table number, authorized filters, pagination, status display, and visibility of cancellations and reprints.
- [ ] **Order sources:** Define dine-in, waiter-assisted, QR, takeaway, restaurant-owned online, and external orders without losing source references.
- [ ] **Order lifecycle:** Define valid transitions, ownership, cancellation, rejection, partial fulfillment, reopening if allowed, and concurrent edits.
- [ ] **Reference layout:** Evaluate table visualization beside billing, numeric item shortcuts, and dine-in/delivery/pickup selection without treating the observed layout as approved design.
- [ ] **Price snapshot:** Define when item name, variant, price, modifier, tax, and menu versions become fixed for the order or bill.
- [ ] **Multi-terminal:** Decide locking or conflict behavior, stale-cart handling, duplicate submissions, and cross-terminal updates.
- [ ] **Operational states:** Define lost connection, failed save, retry, recovery, clear staff feedback, and data that remains safe to retry.
- [ ] **Candidate data:** Define order, line item, selected modifiers, source references, snapshots, status history, actor, and timestamps.

### 8.2 Taxes and charges

- [x] **D43 direction:** Platform superadmins create and manage dynamic GST, invoicing and statutory compliance fields.
- [ ] **Field governance:** Approve field types, applicability, required values, protected statutory fields, publishing authority, version transitions, offline expiry and historical print/export behavior with qualified review.

**Agreed:** New organizations may use a versioned platform tax default or configure their own. Later platform-default changes do not silently change existing organizations; outlet overrides require owner enablement.

- [ ] **Jurisdiction:** Obtain qualified review of applicable Indian tax and invoice rules, and decide the initial supported jurisdictions.
- [ ] **Tax templates:** Define template ownership, versioning, selection, organization customization, effective dates, and audit history.
- [ ] **Outlet overrides:** Define owner enablement, permitted changes, approval, and display of inherited versus overridden values.
- [ ] **Tax calculations:** Agree inclusive/exclusive pricing, tax components, calculation bases, rounding, exemptions, and effective dates.
- [ ] **Charges:** Define service, packaging, delivery, and other approved charges and their tax treatment for each order source.
- [ ] **Historical integrity:** Define snapshots and corrections so tax or price changes do not rewrite issued bills.
- [ ] **Candidate data:** Agree tax versions, scope, applicability, document snapshots, components, rounding, and authorized changes.

### 8.3 Discounts and coupons

**Agreed:** The organization sets a hard maximum discount. Outlets may be stricter. Organization coupons can target selected or all outlets and have expiry and redemption limits.

- [ ] **Manual discounts:** Define item versus bill discounts, amount versus percentage, eligibility, reasons, permissions, and required approvals.
- [ ] **Additional promotions:** Evaluate category discounts, happy hours, customer-tag eligibility, and buy-one-get-one or free-item offers; define interaction with ceilings, coupon stacking, taxes, and audit before approval.
- [ ] **Complimentary items and bills:** Define authorization, reason, price and discount representation, tax review, reporting, and how recipe-linked consumption is handled at invoice finalization, including items or bills with zero amount.
- [ ] **Ceiling calculation:** Specify the amount or price base used for the organization limit and how multiple discounts interact with it.
- [ ] **Coupon rules:** Define code creation, validity, usage limits, eligible outlets, eligible items, and customer eligibility.
- [ ] **Concurrent redemption:** Decide reservation, redemption, reversal, and retry behavior so usage limits remain correct.
- [ ] **Stacking:** Decide whether coupons, manual discounts, promotions, and other offers may be combined and in which order.
- [ ] **Channels:** Decide coupon use across POS, QR, website, takeaway, and external channels, subject to provider support.
- [ ] **Tax treatment:** Obtain professional review of discount and coupon tax treatment before implementing calculations.
- [ ] **Candidate data:** Define policies, coupons, eligibility, usage counts, redemptions, approvals, and historical snapshots.

### 8.4 Invoices, receipts, and KOT policy

**Agreed:** Organization invoice/KOT settings may be shared with outlets. Finalized invoices use auditable correction or void records, and dispatched KOT changes use amendments.

- [ ] **Document formats:** Define invoice and KOT templates, required fields, logo, tax breakups, print formats, e-receipts, and outlet override policy.
- [ ] **Numbering:** Decide invoice identifiers, outlet/organization scope, financial-year rules, gaps, duplicate prevention, and historical source numbers.
- [ ] **Issue boundary:** Define when a draft becomes final, what can change beforehand, and which actions require approval.
- [ ] **Corrections and voids:** Define authorized actors, reason, linked records, credit/refund implications, display, and statutory requirements.
- [ ] **Split bills:** Define item allocation, shared charges, discounts, rounding, partial settlement, and merging or transferring tables.
- [ ] **Split methods:** Evaluate equal shares, item-based, percentage, and portion-based splits; define rounding remainder, each resulting document, printing/reprints, partial cancellation, payment allocation, and inventory deduplication.
- [ ] **Printing:** Specify supported printers, station mapping, queueing, retry, reprint labels, duplicate prevention, and unavailable-printer recovery.
- [ ] **Terminal and station configuration:** Define each billing terminal's outlet and area assignment, printer-to-kitchen-station routing, device reassignment, authorization, and fallback when a device or network is unavailable.
- [ ] **Customer receipts:** Define delivery channels, consent, customer details, format, retries, and handling of failed delivery.
- [ ] **Candidate data:** Define invoice, lines, totals, tax snapshots, document settings, issuance, corrections, and receipt delivery history.

### 8.5 Payments, refunds, and day closing

- [x] **D42 direction:** Use the selected POS reference for credit, refunds, discounts and waivers. This selects the workflow reference, not undocumented thresholds or legal treatment.

- [ ] **Payment types:** Define cash, card, UPI, gateway and other supported methods, including manual versus provider-confirmed payments.
- [ ] **Split and partial payments:** Distinguish multiple payment methods against one bill from splitting a bill into multiple shares. Decide allocation, remaining balance, overpayment, cancellation, and reconciliation for each.
- [ ] **Cash tender and change:** Define amount tendered, change returned, precision, cash-drawer effects, receipts, and handling of short or excess amounts.
- [ ] **Customer dues:** Specify eligible customers, identification, balance visibility, credit authority and limits, later collections, corrections, privacy and reconciliation.
- [ ] **Waivers:** Define approval, reason, limits, tax/accounting treatment, audit, reversal and reporting. Never automatically treat an underpayment as waived; the notes contain an inconsistent numeric example that requires verification.
- [ ] **Tips:** Decide whether to record tips, their payment and reporting treatment, and how they differ from service charges and sales; obtain appropriate accounting review.
- [ ] **Provider integration:** Confirm provider choice, credentials, supported operations, fees, settlement timelines, and official access.
- [ ] **Payment states:** Define pending, success, failure, reversal, timeout, retry, and reconciliation behavior without assuming provider states.
- [ ] **Bill-linked QR:** Evaluate an exact-amount payment QR and confirmed-payment update; decide how unpaid, partial, due, and failed payments affect table settlement.
- [ ] **Refunds:** Define approval, original-method rules, partial refunds, failed refunds, invoice corrections, and audit.
- [ ] **Cash management:** Define opening balance, cash movements, cash count, discrepancies, reasons, and who can close or reopen a till.
- [ ] **Drawer operations:** Evaluate controlled cash top-ups, withdrawals, expenses, and delivery-related cash/change; define evidence, permissions, reconciliation, and protection against recording a purchase or expense twice.
- [ ] **Day closing:** Define outlet business-day boundaries, overnight operation, payment totals, outstanding orders, variance handling, and reporting.
- [ ] **Close sequence and evidence:** Define when to stop or redirect new transactions, count cash, compare tender records, record unresolved variances and reasons, approve closing, and permit reopening; ensure authorized corrections preserve history.
- [ ] **Cash expectation:** Define opening float plus approved cash received and additions, less change, payouts and withdrawals, with handling for refunds and corrections; distinguish counted cash from expected cash and prevent double counting.
- [ ] **Payment settlement timing:** Separate a recorded successful card/UPI payment, provider payout, and bank receipt. Define reconciliation dates, fees, tips, rounding, unresolved discrepancies, and evidence without treating delayed bank settlement as failed payment.
- [ ] **Due and close policy:** Decide whether outstanding or credit bills can remain at day close and how they are classified. Do not equate invoice finalization, credit allocation, payment confirmation, and collection.
- [ ] **Reconciliation:** Define matching of invoices, payments, settlements, fees, refunds, and imported history without double counting.
- [ ] **Candidate data:** Define payment attempts, transactions, refunds, settlement references, terminal/till activity, close records, and immutable history.

## 9. Stage 6: Kitchen operations and KOT

**Agreed:** A dispatched KOT is amended rather than silently overwritten. Inventory consumption is triggered by invoice finalization, not KOT dispatch.

- [ ] **Stations:** Define stations, assigned items, station access, printer/KDS routing, fallback, and permitted rerouting.
- [ ] **Ticket structure:** Define multiple tickets per order, item grouping, quantities, preparation notes, and amendment references.
- [ ] **Multiple rounds:** Define table and timestamp details, subsequent KOT rounds, combining them into a bill, and whether printing changes occupancy or starts an order clock.
- [ ] **Kitchen states:** Define accepted, preparing, ready, completed, cancelled, and other states only after agreeing the actual workflow.
- [ ] **Preparation start:** Define how preparation status informs cancellation and wastage handling, including cases before invoice finalization.
- [ ] **Amendments:** Define additions, removals, quantity changes, reasons, notifications, and how staff acknowledge changes.
- [ ] **KDS:** Define station filtering, visibility, timers, alerts, acknowledgements, connectivity recovery, and accessibility.
- [ ] **Printing recovery:** Define queue behavior, unavailable printer handling, reprints, and how to avoid duplicate kitchen work.
- [ ] **Event contract:** Define the invoice-finalization event, line identifiers, recipe version reference, delivery guarantees, and duplicate handling before inventory implementation.
- [ ] **Candidate data:** Define station, ticket, ticket item, version or amendment, preparation event, printer job, actor, and timestamps.

## 10. Stage 7: Customer QR, takeaway, and direct ordering

- [ ] **Customer menu:** Decide which menu, outlet, prices, taxes, availability, and modifiers a customer can see.
- [ ] **Table token:** Define expiry, rotation, abuse protection, table transfer behavior, and validation against the correct outlet.
- [ ] **Customer identity:** Decide guest versus identified ordering, optional contact fields, consent, and identity verification.
- [ ] **Cart and submission:** Define customization, order confirmation, duplicate submissions, unavailable items, and cancellation rules.
- [ ] **Customer payment:** Decide when payment is required, supported methods, payment failures, and refunds for each flow.
- [ ] **Order tracking:** Define customer-visible statuses, refresh/reconnection, notifications, and privacy.
- [ ] **Takeaway:** Define pickup time, handover, customer details, delays, cancellations, and payment status.
- [ ] **Ordering website:** Define its relationship to the existing catalog and orders, branding, domain, accessibility, and stage placement.
- [ ] **Candidate data:** Define customer order source, table reference, customer consent, pickup/handover details, and public-session boundaries.

## 11. Stage 8: External ordering and channel integrations

**Agreed:** Billnosh remains the catalog source of truth. Each provider has separate mappings and adapters; external edits are reviewed rather than silently imported.

- [ ] **Provider access:** Verify official partner access, allowed actions, commercial terms, supported regions, and documentation for each provider.
- [ ] **Connection scope:** Define organization/outlet mapping, credential ownership, setup, rotation, revocation, and least-privilege access.
- [ ] **Menu mapping:** Define supported item/category/variant/add-on fields, external IDs, prices, schedules, and provider-specific validation.
- [ ] **Publish workflow:** Specify selection, approval, status, errors, partial failure, retries, version history, and rollback or recovery.
- [ ] **Availability:** Define item stock toggles, opening hours, conflict handling, and which changes a provider actually supports.
- [ ] **Timed item-off:** Evaluate selected or all channels, example durations of 2/4/8/24 hours, indefinite or custom time, scheduled restoration, and early manual restoration; defaults remain open.
- [ ] **Store status:** Distinguish online ordering availability from physical closure; define temporary offline reason, reopening date/time, early manual reopening, and interaction with recurring opening hours.
- [ ] **External changes:** Define how differences are surfaced, reviewed, and accepted or rejected without overwriting canonical data silently.
- [ ] **Order ingestion:** Define acceptance, optional auto-acceptance, timeouts, cancellation, item mapping, source identifiers, and duplicate handling.
- [ ] **Online order view:** Define preparation time, customer/item details, provider order ID, pickup code and assigned rider where supplied, ready notifications, and provider-supported behavior.
- [ ] **Incoming-order alerts:** Evaluate audible and visual alerts, acknowledgement, accessible alternatives, volume, missed alerts, and recovery without relying on an alert as the order's only record.
- [ ] **Print choices:** Evaluate saving with bill-plus-KOT printing versus KOT-only printing; decide independently whether either action finalizes an invoice.
- [ ] **Messaging orders:** Evaluate a third-party messaging-order flow, item/add-on and contact/address sync, manual/automatic acceptance, KOT, customer status messages, and availability restrictions.
- [ ] **Offer publishing:** Separate offer creation, eligibility, provider menu/update trigger, application, and redemption; verify external capabilities and agreements.
- [ ] **Status updates:** Map provider and Billnosh order/kitchen states, failures, retries, and out-of-order messages.
- [ ] **Webhooks:** Define authentication, replay protection, idempotency, retry behavior, monitoring, and credential isolation.
- [ ] **Financial reconciliation:** Define provider sales, commissions, fees, refunds, settlements, and discrepancies using verified provider data.
- [ ] **Provider payout review:** Define how order-level gross amounts, discounts, taxes, charges, fees, refunds, payout dates, and provider statement identifiers are compared without assuming identical provider fields or settlement timing.
- [ ] **Candidate data:** Define provider connection, scoped credentials, mappings, publication history, external events, order references, and reconciliation records.

## 12. Stage 9: Reporting and historical invoice migration

### 12.1 Reports

- [ ] **Report catalogue:** Approve reports for sales, taxes, items, categories, outlets, staff actions, discounts, payments, orders, channels, and inventory as available.
- [ ] **Definitions:** Agree the meaning of gross and net sales, discounts, taxes, refunds, cancelled bills, and outstanding balances.
- [ ] **Operational reports:** Define guest-cover counts, table turnaround, complimentary and waived amounts, item removals, staff activity, running tables, and sales by channel where supported; do not infer theft from variances.
- [ ] **Settlement and exception detail:** Evaluate per-bill payment method and timestamp, changes, discount reasons, cancellations, reprints, and summaries by terminal, item/category, and authorized staff; define permissions and whether corrections update or append history.
- [ ] **Business day:** Define timezone, overnight trading, closing and reopening behavior, and historical date boundaries.
- [ ] **Permissions:** Define organization, outlet, staff, and platform access for viewing, filtering, downloading, and exporting reports.
- [ ] **Freshness:** Decide whether each report is live or delayed and how incomplete or pending data is shown.
- [ ] **Owner dashboard and delivery:** Decide authorized single-outlet versus combined views, last-updated or last-synchronized time, graphs, spreadsheet exports, and scheduled emailed reports; define consent, access and failure handling.
- [ ] **Exports:** Decide formats, large export behavior, sensitive-data masking, audit, retention, and time limits.
- [ ] **Historical data:** Define how imported invoices appear in totals and breakdowns, with visible provenance and no double counting.
- [ ] **Candidate data:** Define report inputs, filters, aggregation rules, provenance, source events, and reconciliation outputs.

### 12.2 Historical invoices from a previous system

**Agreed:** If migrated, historical invoices are read-only history included in Billnosh reports, not newly issued invoices. Consider migration at the last stage; timing and inclusion remain open. Feasibility depends on authorized source exports.

- [ ] **Source evidence:** Obtain sanitized representative exports and confirm authorized access, available file formats, and source data quality.
- [ ] **Export before cutover:** Inventory accessible source exports and retention obligations while access remains available: sales and tax summaries, itemized invoices, menus/prices/variants, customers and consent where permitted, recipes/stock, and staff assignments. Verify which records are actually accessible and transferable.
- [ ] **Coverage:** Decide date range, outlet mapping, migration cutoff, required detail, and treatment of missing invoice lines or totals.
- [ ] **Source identity:** Define external source, original invoice number, source record identifier, outlet, dates, status, and provenance.
- [ ] **Financial details:** Specify treatment of line items, quantities, taxes, discounts, charges, payments, refunds, and original totals when present.
- [ ] **Missing data:** Define review, reporting limitations, and warnings; never silently fabricate absent amounts or recalculate source totals as if original.
- [ ] **Duplicates:** Define detection across repeated uploads, multiple files, outlets, invoice numbers, and overlap with native Billnosh sales.
- [ ] **Cancelled/refunded records:** Define status mapping, related documents, reporting signs, and accounting treatment with professional review.
- [ ] **Reconciliation:** Agree record counts, date/outlet totals, discrepancy review, approval, and completion evidence before migrated reports are relied on.
- [ ] **Cutover safety:** Define a source-specific cutoff, protected backups, a single live system for each transaction, non-issuing shadow comparisons where feasible, discrepancy resolution, and rollback. Never issue duplicate live bills, charge customers twice, create duplicate KOTs, or double-count stock/sales during comparison.
- [ ] **Operational safety:** Imported history must not issue new invoices, create payment transactions, trigger KOTs, or deduct stock.
- [ ] **Corrections and removal:** Define who can correct source mapping or withdraw an import while preserving audit and report integrity.
- [ ] **Candidate data:** Define source file, import batch, mapping version, read-only record, provenance, discrepancies, and authorized review history.

## 13. Stage 10: Desktop, offline, printing, and devices

- [ ] **Offline scope:** Core POS offline is a pilot target for menus, orders, KOTs, invoices, cash, and printing. Define supported devices, authorization, other payment methods, reports, and whether inventory operations are also available offline; provider-dependent actions need connectivity.
- [ ] **Local data:** Define the SQLite data subset, encryption, permissions, retention, synchronization, and handling of a lost device.
- [ ] **Sync order:** Define operation identifiers, idempotency, ordering, retries, partial failures, and replay after reconnection.
- [ ] **Conflicts:** Define rules for concurrent edits, stale menus or prices, duplicate invoice numbers, stock changes, and human resolution.
- [ ] **Offline finance:** Obtain approval for invoice numbering, payment evidence, tax snapshots, settlement, and later reconciliation.
- [ ] **Offline invoice and stock:** Define how an offline-finalized invoice records its recipe/version and consumption exactly once, including local persistence, stock visibility, retries, sync conflicts, and server reconciliation. Do not silently delay, duplicate, or claim confirmed inventory without an approved policy.
- [ ] **Hardware:** Define supported terminals, printers, scanners, cash drawers, operating systems, and device ownership.
- [ ] **Mode and session controls:** Decide device-specific keyboard/touch preferences, session locking, logout, shared-terminal handling, and behavior after configuration changes without assuming a restart is required.
- [ ] **Printing:** Define local printer discovery, station assignment, failures, duplicate prevention, and recovery.
- [ ] **Desktop lifecycle:** Define packaging, updates, rollback, access revocation, support, and minimum supported versions.
- [ ] **Dependency:** Resolve the documented Stage 10/11 sequencing question before planning offline inventory-dependent behavior.

## 14. Stage 11: Inventory, recipes, purchasing, and central kitchen

### 14.1 Stock, recipes, and consumption

**Agreed:** Record recipe-based theoretical consumption once when the invoice is finalized, even if unpaid. KOT dispatch, payment, and reprints are not separate deduction triggers. Cancellation, wastage, void, refund, and correction treatment remain open.

- [ ] **Ingredients:** Define identifiers, names, categories, locations, units, suppliers, status, and allowed duplicate rules.
- [ ] **Units and conversion:** Define measurement precision, purchase-to-stock and recipe conversions, yields, and conversion changes.
- [ ] **Recipes:** Define ingredients, quantities, serving yield, preparation stages, versioning, effective dates, and approval.
- [ ] **Packaged stock and import:** Define direct tracking for packaged items, manual opening/closing entries, and whether stock spreadsheets are imported.
- [ ] **Variants and modifiers:** Define recipe differences for item variants, add-ons, removals, substitutions, and combos.
- [ ] **Consumption event:** Specify transaction boundary, event identity, recipe version, retries, duplicate prevention, and unavailable recipe behavior.
- [ ] **Cancellation:** Define preparation and cancellation before finalization, post-finalization corrections/voids, refunds, wastage, partial quantities, and amendments without assuming physical stock is returned.
- [ ] **Stock movements:** Define receiving, consumption, returns, transfers, waste, adjustments, audit reasons, and append-only correction records.
- [ ] **Reservation and negative stock:** Decide whether to reserve, warn, block, or allow negative stock and how channels reflect availability.
- [ ] **Stock counts and closing:** Define count frequency, physical versus theoretical stock, variances, approval, closing, and reopening.
- [ ] **Expiry and batches:** Define tracking, allocation, alerts, returns, waste, and handling of missing batch information.
- [ ] **Costing:** Choose costing method, recipe cost, purchase price changes, yield losses, and financial reconciliation rules.
- [ ] **Profitability reports:** Define ingredient-price history, dish base cost, selling-price comparison, profit or margin methodology, and price-review workflow; no formula is yet approved.
- [ ] **Alerts and forecasting:** Define low-stock thresholds, expiry notices, forecast inputs, recipients, and action ownership.
- [ ] **Candidate data:** Define ingredient, unit, conversion, recipe/version, component, stock location, movement, count, batch, and event reference.

### 14.2 Suppliers, purchasing, and central kitchen

- [ ] **Supplier records:** Define supplier identity, contacts, tax information, product/unit references, terms, and authorized access.
- [ ] **Purchase orders:** Define creation, approval, supplier or central-kitchen destination, status, amendments, cancellation, and partial fulfillment.
- [ ] **Goods receiving:** Define ordered versus received quantities, quality checks, costs, stock movements, and discrepancies.
- [ ] **Supplier invoices:** Define purchase invoice capture, linkage to receipts and orders, payment state, tax treatment, and audit.
- [ ] **Purchase entry example:** Evaluate supplier, invoice date and identifier, supplier tax identifier, tax components, item, quantity, unit, and date-range search. Define unit conversions and qualified tax review; example tax rates and fixed units are not defaults.
- [ ] **Combined supplier settlement:** Define whether and how multiple supplier invoices can be settled together, with allocations and reconciliation.
- [ ] **Returns:** Define damaged goods, supplier return, central-kitchen return, stock effects, credit documents, and approvals.
- [ ] **Transfers:** Define requests, dispatch, in-transit status, receipt, shortages, loss, and source/destination permissions.
- [ ] **Central kitchen:** Define production, yield, requests, fulfillment, multiple outlet allocation, stock ownership, and routing.
- [ ] **Price comparison:** Define supplier data sources, update frequency, comparison basis, permissions, commercial access, and verification.
- [ ] **Supplier references:** Evaluate price/sample comparison and any external supply-ordering partner, including verified availability and terms; historical claims are not contractual commitments.
- [ ] **Invoice extraction:** Define authorized file sources, extraction quality, human review, sensitive-data handling, and reconciliation before stock or accounts change.
- [ ] **Candidate data:** Define supplier, purchase order and lines, receipt, supplier invoice, transfer, production batch, return, and review records.

## 15. Stage 12: Mobile applications and phone POS

- [ ] **Users and tasks:** Decide which owner, manager, waiter, kitchen, or other staff actions are supported in the mobile application.
- [ ] **API reuse:** Specify authorized API contracts, shared behavior, notification needs, and how mobile respects organization/outlet permissions.
- [ ] **Device support:** Decide operating-system versions, distribution, updates, accessibility, device security, and support.
- [ ] **Offline mobile:** Decide whether mobile workflows need offline behavior or require a connection.
- [ ] **Cashier on phones:** Full phone POS is a pilot target. Define supported phones, screen layouts, browser/native delivery, printer connectivity, performance, and how the agreed offline core applies per device.

## 16. Stage 13: Broader invoicing and accounting

- [ ] **Scope boundary:** Decide which functions belong to restaurant POS billing versus the later accounting and invoicing phase.
- [ ] **Document types:** Define estimates, sales orders, delivery documents, purchase invoices, returns, credit notes, and debit notes as applicable.
- [ ] **Balances and reconciliation:** Define customer/supplier balances, payment allocation, bank/provider reconciliation, and exception handling.
- [ ] **Accounting integration:** Decide required exports or external accounting systems, official access, mapping, retries, and reconciliation.
- [ ] **Statutory requirements:** Obtain qualified review of GST, numbering, retention, e-invoicing, filing, and jurisdiction-specific obligations.
- [ ] **Historical records:** Define how migrated historical documents are distinguished from new documents without duplicating sales or balances.
- [ ] **Candidate data:** Define document types, numbering, lines, linked corrections, balances, settlements, and audit history after scope approval.

## 17. Additional implementation targets: stage placement still open

All areas in this section are product targets. The customer ordering website
is part of the discussed channels targeted for the pilot; other areas' pilot
inclusion, and all areas' detailed requirements and stage placement, remain open.

### 17.1 Customers, loyalty, campaigns, and feedback

- [ ] **Customer profiles:** Define permitted customer fields, identity matching, duplicates, organization/outlet visibility, and purchase history.
- [ ] **Cross-channel customer identity:** Decide whether authorized in-house, website, and external orders can be associated with one customer, using provider-supplied data only where permitted; define identity confidence, consent, corrections, and separation across organizations.
- [ ] **Profile examples:** Evaluate phone, email, tax identifier, favorites, tags, birthday, anniversary, and visit history only where necessary; define optionality, consent, retention, access, and duplicate handling.
- [ ] **Privacy and consent:** Decide collection purposes, consent records, communication preferences, retention, deletion, and access.
- [ ] **Loyalty:** Define points or wallet behavior, earning, redemption, expiration, refunds, fraud controls, and outlet scope.
- [ ] **Manual loyalty adjustments:** If supported, define staff grants, reason, approval, limits, reversals, audit, customer visibility, and effects on offers; never assume reference reward terms.
- [ ] **Campaigns:** Define segments, eligibility, content approval, communication channels, opt-out, budgets, and delivery limits.
- [ ] **Dynamic segments:** Define a reusable rule builder with nested AND/OR, comparisons, dates, spending, visit frequency and location; save, refresh, preview counts, and reuse segments across permitted channels.
- [ ] **Segment examples:** Decide treatment of last bill above INR 2,000, no visit for 20 or 90 days, locality/PIN code, high spend, birthdays/anniversaries, and combined conditions; these are illustrative, not defaults.
- [ ] **Campaign workflow:** Define segment selection, channel, message/template, optional offer, scheduling/sending, delivery/read data where available, redemptions, and revenue attribution.
- [ ] **Messaging rules:** Define approved templates, personalization, media, consent, provider access, status tracking, and opt-out; a business verification badge is not guaranteed.
- [ ] **Feedback:** Define collection, visibility, response ownership, moderation, retention, and any external integrations.
- [ ] **Candidate data:** Define customer identity, consent, loyalty activity, campaign participation, and feedback only after approving scope.

### 17.2 Reservations, tokens, and self-service kiosks

- [ ] **Reservations:** Define availability, party size, time slots, table assignment, confirmation, cancellation, no-shows, and permissions.
- [ ] **Tokens:** Define where tokens are issued, numbering, customer display, readiness, handover, expiry, and operational recovery.
- [ ] **Kiosks:** Define supported hardware, customer flow, menu, accessibility, payment timing, order submission, and assistance or failure handling.
- [ ] **Data and dependencies:** Define relationships to tables, orders, payments, customers, devices, and approved stage placement.

### 17.3 AI-assisted capabilities

- [ ] **Use cases:** Identify exactly which assistance is required and which user decisions it supports; no specific AI behavior is approved yet.
- [ ] **Human control:** Define review, confirmation, correction, and fallback; do not assume autonomous stock, financial, or menu changes.
- [ ] **Data access:** Specify tenant/outlet authorization, minimum data needed, privacy, retention, consent, and whether external processing is permitted.
- [ ] **Providers and cost:** Approve any model, service, dependency, access terms, cost controls, and operating location before introducing it.
- [ ] **Quality and safety:** Define accuracy criteria, uncertainty display, error handling, logging without sensitive data, and monitoring.

### 17.4 Notifications and communication

- [ ] **Events and recipients:** Decide which order, kitchen, stock, employee, payment, and platform events notify which authorized users.
- [ ] **Channels:** Define in-app, email, or other approved delivery channels, provider access, preferences, and consent where applicable.
- [ ] **Delivery:** Define templates, language, retries, duplicate prevention, failure visibility, and notification history.
- [ ] **Privacy:** Limit message content and recipient access to the relevant organization, outlet, and purpose.

### 17.5 Restaurant expenses

- [ ] **Scope and placement:** Decide whether operational expense entry is required for the pilot, a later stage, or an accounting integration; do not assume purchase invoices and expenses are interchangeable.
- [ ] **Expense entry:** Define outlet, business date, category or item, amount, optional quantity/unit, person, cash/bank or other payment mode, supporting evidence, and validation.
- [ ] **Corrections and reporting:** Define authorization, edit/void history, reasons, cash-drawer impact, date filters, reconciliation, and prevention of duplicates with purchasing or accounting. A clear-screen action must not silently erase saved financial history.

## 18. Cross-cutting schema, API, and reliability decisions

**Agreed architecture:** Rust owns business rules, permissions, money, and state. PostgreSQL is the primary database. The frontend and backend are independently developable. Orders, bills, KOTs, and payments are separate concepts.

- [ ] **Schema ownership:** For each approved module, identify domain owner, records, relationships, required/optional fields, constraints, and deletion behavior.
- [ ] **Tenant isolation:** Define how every read, write, import, report, job, and event uses server-resolved organization and outlet scope.
- [ ] **Keys and integrity:** Apply the existing UUIDv7, exact-decimal, UTC timestamp, and tenant-key conventions; decide module-specific uniqueness and foreign keys.
- [ ] **Financial history:** Define immutable invoice and payment snapshots, rounding, correction links, and reconciliation boundaries.
- [ ] **Lifecycle records:** Define states, allowed transitions, timestamps, actors, reasons, and history for each business object.
- [ ] **Transactions:** Decide what must succeed atomically, especially invoice issuance, payment state, order events, and inventory movements.
- [ ] **Idempotency:** Specify operation identifiers and safe retries for payments, imports, provider events, invoice-triggered consumption, and other sensitive actions.
- [ ] **Concurrency:** Define conflict detection and recovery for simultaneous staff, terminals, imports, and asynchronous updates.
- [ ] **Migrations:** Specify forward-compatible database changes, data backfills, deployment sequence, rollback approach, and retention.
- [ ] **API contracts:** Agree endpoints only when their module is approved, including actor, scope, request/response, validation, errors, and audit.
- [ ] **API conventions:** Decide versioning, pagination, filtering, uploads, request IDs, rate limits, compatibility, and deprecation.
- [ ] **Generated types:** Define the Rust OpenAPI export and generated TypeScript client workflow without hand-written duplicate contracts.
- [ ] **Real-time:** Define authorized subscriptions, event contents, reconnect, revocation, missed events, and re-fetch behavior.
- [ ] **Background jobs:** Define queue ownership, retries, limits, monitoring, idempotency, and failure handling when a job is needed.
- [ ] **Outbox and row-level security:** Decide whether to adopt the proposed transactional outbox and database row-level security; neither is implemented.
- [ ] **Observability:** Define request correlation, logs, metrics, alerts, operational dashboards, and exclusion of secrets or unnecessary personal data.
- [ ] **Extension points and debt:** For each approved module, record real adapter/contract needs, compatibility constraints, deferred decisions, risks, owners, and follow-up timing; avoid speculative plugin systems or service extraction.
- [ ] **Data retention:** Agree retention, export, deletion, legal hold, restoration, and access rules for customer, staff, financial, and audit data.
- [ ] **Files and media:** Decide when object storage is needed, access controls, upload limits, retention, and authorized providers.

## 19. Production readiness and release

- [ ] **Hosting:** Decide provider, region, environment separation, network boundaries, service accounts, and expected capacity.
- [ ] **Security:** Define TLS, secret storage/rotation, least privilege, privileged MFA, audit protection, incident response, and dependency review.
- [ ] **Backups:** Define backup frequency, encryption, off-site retention, recovery objectives, restore procedure, and responsible owners.
- [ ] **Monitoring:** Define availability, error, latency, queue, provider failure, database, device, and business-critical alerts.
- [ ] **Deployment:** Define release approvals, database migration order, rollback or recovery, configuration, and compatibility checks.
- [ ] **Compliance:** Obtain qualified tax, accounting, privacy, and other jurisdictional review before using the product with real restaurant data.
- [ ] **Pilot readiness:** Agree which staff, devices, outlets, workflows, migration results, training, and operational support are needed for a pilot.
- [ ] **First-day verification:** Define owner-approved checks for supported order types, tax presentation with qualified review, station/printer routing, payment and due handling, outlet permissions, audit trail, day-end reconciliation, and provider access where in scope.
- [ ] **Onboarding scope proposal:** Decide Stage 1 treatment of subscription plans and ownership transfer. Under D39, consider CSV imports at the last stage, not during initial onboarding.
- [ ] **Onboarding services:** Decide catalog setup, merchant training, inventory guidance, and ongoing support; reference commercial figures are historical and do not set Billnosh pricing.
- [ ] **Validation policy:** Use relevant existing checks and report limitations; do not create test cases or test files until explicitly requested.
- [ ] **Go-live decision:** Confirm approved workflows, financial reconciliation, access isolation, backups, support, and unresolved risks before live operation.

## 20. Working through the checklist

1. Select the next roadmap stage and identify the specific items needed for that stage.
2. Resolve routine behavior, schema, API, sequencing and implementation details independently. Apply D44 to consequential decisions only.
3. Record approved decisions and update the existing product plan, decision register, roadmap if necessary, and this checklist together.
4. Obtain required wireframe and implementation approval before writing business functionality.
5. Implement only the approved scope, reuse existing functionality, validate with appropriate existing checks, and report limitations.
6. Demonstrate and obtain review; then wait for the next instruction before starting another scope.

## Execution readiness audit

**23 December 2026, static inspection.** Use this as the entry gate for the
[execution ledger](docs/workflows/roadmap.md#execution-ledger). Section
numbers above supply detailed requirements; the table below identifies
blocking decisions, not an alternative specification. No business module
is implemented, approved for execution, verified or released. This review
did not start services, install dependencies or run builds.

### Evidence and decision coverage

| Register entries    | Status and repository evidence                                                                                                                                                                                                                              | Remaining destination                                                                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| D3/8/14/15/16/19/21 | Scaffold present: proprietary license, Rust workspace with two binaries and 18 library crates, route groups, shared TS presets, local Compose, dependency policy and filtered CI. Boundaries exist as folders, not behavior.                                | Preserve pins, consolidated crates and licensing throughout. F, A05 and G make the runtimes and operational boundaries real. |
| D4/9/11/12/13/18/20 | Partial tooling only. `Cargo.lock` contains workspace packages, not a linked Axum/SQLx runtime. Web root returns null; Next config has no rewrite. API and worker print and exit. Type generator exits without its missing spec. CI lacks drift generation. | F01-F05, A05, C02, E04, G01; no extra queue or storage before a consumer.                                                    |
| D1/2/10/22/23/33/40 | Confirmed, unimplemented. No migrations, identities, role checks, sessions, audit or MFA. Platform privilege is not a tenant role.                                                                                                                          | A01-A07, E01-E04, S02/S04; D40 applies to every protected action.                                                            |
| D6/24-30/32         | Confirmed direction, not contracts. Catalog, dining, billing and integration libraries have no wired modules.                                                                                                                                               | A08, C, D, O, B, P, K, Q, I, R.                                                                                              |
| D5/17/34/37-39      | Confirmed targets; detailed coverage open. Desktop/mobile are placeholders. No inventory or purchasing crate exists.                                                                                                                                        | Q02-Q04, L, N, U, M, H, X; D37 placement is proposed, not approved.                                                          |
| D7/31/35/36         | D7 governs order; D31 superseded, D35 timing superseded. D36 applies only if migration proceeds.                                                                                                                                                            | B05/N04 for D38; J only at the last decision point.                                                                          |

Evidence: [foundation](README.md), [architecture](docs/architecture/README.md),
[backend map](docs/backend/README.md), [database](docs/database/README.md),
[API](docs/api/README.md), [frontend](docs/frontend/README.md),
[operations](docs/deployment/README.md), [decisions](docs/architecture/decisions.md).
The workspace declares dependencies but member manifests do not opt in yet.
Node and Docker commands were discoverable locally; Cargo, pnpm and SQLx
were not on this shell's PATH. This is a workstation prerequisite, not a
repository failure. Historical check results are not current runtime evidence.

### Conflicts and disposition

| Evidence                                                                                                                                                 | Impact and controlling interpretation                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Restaurant workflows' final imports section formerly said respective stages; D39 supersedes D35 timing.                                                  | No CSV work in A/E/C. Keep C06 template copying distinct from J03 file matching.                                                                 |
| Earlier product-plan overlap suggested parallel Stages 3/4 and coordinated 11/10; D7 requires order.                                                     | Schedule C then D and L then N. Share designs early, not implementation; B05 is blocked by the joint design, not by a future crate.              |
| Earlier R8.1 device list omitted phones; R15 asks about offline mobile. D39 includes full phone cashier.                                                 | O02 includes phone layout. M completes device delivery. Approve exact offline combinations, not a reduced cashier scope.                         |
| Earlier architecture and backend wording implied selected client runtimes and outbox routing. The guides now distinguish these from confirmed decisions. | Do not add runtimes, outbox or RLS by inference. D18 PostgreSQL jobs and explicit server authorization remain binding.                           |
| R4.1 setup-link proposal and reserved registration route versus D22.                                                                                     | A06 uses forced replacement of temporary credentials; neither self-registration nor a replacement bootstrap is approved.                         |
| PR template requests added tests; security guide describes expected coverage. Current development instructions defer new cases/files.                    | No testing backlog. Report existing non-unit evidence, manual observations and residual risk; an empty suite does not satisfy release assurance. |
| Research originally called India-first an assumption; D6 confirms India/GST first.                                                                       | Preserve D6. Vendor prices, product claims and example tax values are not commercial terms or legal rules.                                       |

### Blocking inputs by milestone

All rows require the module approval process in section 20. **Missing**
means no executable specification was found, not that the topic is absent.
Record approved resolutions with date, rationale and affected task IDs.

| Source and gap                                                 | Preparation, responsible party and consequence                                                                                                                                                                                                                                                                                                                           | Blocks                              |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| 2-3, 18: runtime contract and approved design baseline missing | Engineering proposes a read-only health surface under `/api`, liveness independent of storage, readiness unavailable on required database failure, redacted errors and local same-origin routing. Approve response, version, startup variables, migration policy, UI tokens/locales and accessibility before affected work. Otherwise clients cannot integrate reliably. | F01-F05                             |
| 4.1-4.4, roles guide: policies open                            | Security lead specifies first operator enrollment, recovery, credential expiry/delivery, MFA, sessions, CSRF, audit retention and revocation. Operations approves grant/denial and high-risk approval matrix. Missing policies risk unaccountable access.                                                                                                                | A01-A07, E, all scoped operations   |
| 2, 4.2, 5, 7: venue differences underspecified                 | Product maps table service, counter/cafe, delivery kitchen, food court, bakery/sweets, bar and remaining agreed formats to hours, pricing, modifiers, areas, printer routes and permissions. Record scale, peak response targets, supported locales, screen sizes and approver per journey. Prevent a single demo becoming the pilot definition.                         | A07, C, D, O, M, G                  |
| 5, 7-9: conflicting edits and state boundaries open            | Operations defines shortcut collisions, override precedence, transfer/merge, hold, open-price, handoff, cancellation, ticket rounds, print uncertainty and desk-specific limits. Engineering records allowed actor, version, conflict, retry and recovery per action. Avoid lost work and duplicate food.                                                                | C03-C07, D02-D03, O, B03, P05, K    |
| 8, 12-14: legal and financial policy missing                   | Qualified adviser and finance approve GST applicability, rounding, charges, promotions, zero-value sales, numbering online/offline, split remainders, partial settlement, refunds, dues, tips, waivers and closing evidence. Keep unapproved optional modes unavailable.                                                                                                 | A08, B, P, R, L05, U05, H           |
| 8.4, 13, 14: no cross-domain issuance agreement                | Engineering and stock lead define immutable source line/allocation identity, recipe version at sale, missing-recipe outcome, local durability, replay, correction and waste treatment. Specify whether to block or flag stock exceptions; never substitute the latest recipe. Risk: duplicated or missing stock.                                                         | B05, L02-L06, N03-N05               |
| 3, 9, 13, 15: no supported device matrix                       | Engineering records OS/browser, local Rust execution, storage protection, printer protocol/connection, lock and offline duration, outage conflict ownership and update recovery per target device. Distinguish loss of internet from loss of local printer connectivity.                                                                                                 | B03, K01/K04, L, M                  |
| 8.5, 10-11, 17.4: external capabilities not evidenced          | Partnerships secures official agreements, regional eligibility, sandbox, supported operations, callbacks, fees and payout data per gateway, Zomato, Swiggy, messaging and any additional channel. Obtain early; unsupported commitments block the broad pilot, not F.                                                                                                    | P03-P04, Q03-Q05, I, R01, S03       |
| 10, 12, 17, 18: privacy and metric definitions open            | Product/legal approve guest identity, consent, QR expiry, authorized fields, retention, report formulas, exports and close/reopen authority. Avoid misleading combined totals and unauthorized disclosures.                                                                                                                                                              | D02, Q, R, G03, X01/X05/X06/X08     |
| 14: stock policies and boundaries open                         | Stock lead approves unit precision, yield changes, packaged items, lots, expiry, negative stock, returns, counts, costing, transfers and purchase evidence. Engineering assigns inventory/purchasing ownership without cycles.                                                                                                                                           | N, U, X09-X10                       |
| 4.5, 18-19: D41 confirmed, specific terms open                 | Business sets plan terms, support, ownership policy, grace and suspension; operations defines region, capacity, availability, recovery objectives, incident contact and sign-off. Local Prometheus scrapes itself; CODEOWNERS is a template.                                                                                                                             | A07 constraints, G, S, live rollout |
| 2, 16-17: additional placement open                            | Product confirms optional workflows and enterprise scope; finance defines document boundaries; engineering confirms connectors and approved AI inputs. No automatic commitment to franchise isolation, payroll or autonomous purchasing.                                                                                                                                 | H, X                                |
| 6, 12.2: export access and source quality unknown              | Obtain authorized inventory of available exports before access expires; decide inclusion, mapping, cutoff and reconciliation only at final review. No invented history.                                                                                                                                                                                                  | J only                              |

**First handoff when authorized:** select F01, not an entire stage. Its
input is the approved runtime contract above, `apps/api/Cargo.toml`,
`apps/api/src/main.rs`, `apps/api/src/lib.rs`, root workspace dependencies
and the environment template. Limit changes to boot/configuration and its
run instructions. Stop before F04 routes, business migrations or auth.
F02 and F03 can be assigned separately once their own inputs are approved.
