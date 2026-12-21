# Billnosh: Pending Requirements and Development Decisions

**Planning snapshot: 21 December 2026.** This is a self-contained checklist of
what still needs discussion, definition, approval, or implementation. An
unchecked item is not an approved solution, schema, API contract, or
instruction to start development. Some items are questions to resolve; others
are agreed capabilities whose detailed behavior and implementation are pending.

## 1. How to read this document

- **Current state:** Billnosh is a monorepo scaffold. The web page is empty, the API and worker do not serve traffic, and there is no business schema, authentication, POS, or inventory implementation.
- **Product direction:** Billnosh is a multi-tenant restaurant operations and POS SaaS. An organization, also called a business or tenant, owns one or more outlets.
- **Stack:** Next.js, React, TypeScript, and Tailwind power the planned web frontend; Rust, Axum, Tokio, and SQLx power the planned modular-monolith backend; PostgreSQL is primary storage and Valkey supports shared services.
- **Infrastructure:** pnpm, Turborepo, and Cargo manage the monorepo; Docker Compose supports local services. Caddy, desktop/offline support, and mobile apps are later or not yet configured.
- **Implementation status:** Every business capability described below remains unimplemented, including those whose high-level direction is already agreed.
- **Decision status:** A stated agreement is binding direction; a checkbox describes something still to specify, approve, or build. Example names and candidate data fields are not final designs.
- **Approval:** Inclusion in the full-product target is not approval to implement a module, include it in the first release, or choose its detailed behavior.
- **Order:** Follow the current Stage 0–13 roadmap. Agree placement for additional targets before development, and do not reorder stages without approval.
- **Documents:** This checklist summarizes the current plan; when a decision is made, update the existing product plan and decision register as well as this checklist so they remain consistent.
- **Development:** Reuse existing code where appropriate, avoid unnecessary abstractions and files, and do not create test cases or test files until explicitly requested.
- **Scope exclusions:** Attendance, staff shifts, leave, and payroll are not in the current employee-management scope. Full cashier POS on phones and seat/chair QR are later decisions.
- **External dependencies:** Provider integrations require verified access, commercial agreements where applicable, and supported capabilities; do not assume any provider supplies a particular API.

## 2. First decisions needed before development

- [ ] **Launch MVP:** Choose which restaurant types, order channels, devices, outlets, and capabilities must work for the first pilot.
- [ ] **Pilot workflow:** Describe a complete working day from opening the outlet through taking orders, kitchen preparation, payment, closing, and reconciliation.
- [ ] **Launch dependencies:** Decide whether inventory, online-order integrations, historical migration, printing, or offline operation are required for the first pilot or can follow.
- [ ] **People and schedule:** Confirm contributors, their roles, capacity and hours per week, target date, holidays, and external dependencies before proposing calendar dates.
- [ ] **Estimates:** Re-estimate all stages; existing person-day bands are provisional and do not cover the full expanded scope or detailed migration work.
- [ ] **Acceptance:** Define measurable outcomes, critical user journeys, device coverage, accessibility, speed targets, and who approves each module.
- [ ] **Wireframes:** Agree the design and approval process for each screen before UI implementation.
- [ ] **Research verification:** Validate operational workflows, device behavior, tax obligations, and external provider contracts using current authoritative information and real restaurant feedback.
- [ ] **Sequence clarification:** Stage 10 says offline work follows stable inventory rules while full inventory is Stage 11; clarify whether agreed inventory design is enough or an approved dependency adjustment is needed.
- [ ] **Additional target placement:** Assign loyalty, campaigns, feedback, reservations, tokens, kiosks, ordering website, supplier-price comparison, invoice extraction, and AI-assisted features to approved stages.

## 3. Stage 0: Application foundation and design

- [ ] **API startup:** Define the minimum runnable Rust API, configuration, local startup, health behavior, error reporting, and shutdown behavior.
- [ ] **Worker startup:** Define when a worker becomes necessary, its process lifecycle, configuration, and operational health checks.
- [ ] **Local development:** Confirm independent frontend/backend workflows, environment setup, service readiness, and required developer commands.
- [ ] **First migrations:** Agree when database migrations begin and how migration review, deployment, compatibility, and recovery are handled.
- [ ] **OpenAPI:** Define the first approved endpoint and the process for generating the API contract and TypeScript client.
- [ ] **Design system:** Agree brand, typography, colors, spacing, shared components, and accessibility requirements without building unapproved screens.
- [ ] **UI states:** Specify loading, empty, validation, network failure, access-denied, recovery, and confirmation behavior for each approved flow.
- [ ] **Languages:** Decide launch languages, date/time and currency presentation, translation ownership, and support for regional scripts.
- [ ] **Device baseline:** Identify browser versions, touchscreen terminals, tablets, screen sizes, printers, and other hardware to support initially.
- [ ] **Speed target:** Define measurable POS response and common-task targets rather than assuming a particular number of clicks.

## 4. Stages 1–2: Platform, organizations, outlets, and access

### 4.1 Platform administration and organization provisioning

**Agreed:** A platform superadmin or authorized platform admin provisions an organization and its initial owner. Superadmin access is persistent, cross-organization, and audited.

- [ ] **Platform roles:** Define the difference between superadmin and other platform admins, their grants, and who can create or revoke them.
- [ ] **Provisioning fields:** Decide the required organization name, contact, legal and tax details, location, status, and initial owner information.
- [ ] **Provisioning lifecycle:** Define draft, active, suspended, reactivated, closed, and deletion behavior, including the effect on outlets and users.
- [ ] **Initial owner:** Define how the platform identifies the individual owner, prevents duplicate identities, and handles an existing account.
- [ ] **Owner credentials:** Decide secure delivery, expiry, replacement, reissue, and failed or unused temporary-credential behavior.
- [ ] **Owner setup:** Specify the order and required fields for organization profile, tax choice, outlets, policies, employees, and menus.
- [ ] **Ownership change:** Decide whether and how ownership transfers, multiple owners, owner removal, and recovery work.
- [ ] **Privileged access safeguards:** Define MFA, reason capture, alerts, support procedures, and who can review cross-tenant activity.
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
- [ ] **Session policy:** Decide session lifetime, rotation, concurrent sessions, device management, logout, and immediate revocation.
- [ ] **Credential recovery:** Define verification, expiry, delivery, recovery, reissue, and support escalation.
- [ ] **Security controls:** Specify MFA, CSRF protection, rate limits, brute-force protection, and privileged-account requirements.
- [ ] **Candidate data:** Define identity, credentials, sessions, invitation or bootstrap records, and audit relationships without storing plain credentials.

### 4.4 Employees, memberships, roles, and permissions

**Agreed:** A person can hold multiple roles at organization and assigned-outlet scopes. Grants combine; organization restrictions take precedence.

- [ ] **Employee profile:** Agree required and optional staff fields, contact visibility, employee identifier, and duplicate identity rules.
- [ ] **Invitation:** Define who can invite employees, how invitations expire, how existing users accept them, and what happens on failure.
- [ ] **Assignments:** Specify one or many outlet memberships, effective dates, transfer, removal, and visibility across outlets.
- [ ] **Outlet switching:** Define the switcher behavior, the active outlet context, and what happens to open work when access is revoked.
- [ ] **Role templates:** Approve responsibilities and default grants for owner, administrator, accountant, manager, cashier, waiter, kitchen staff, and inventory roles.
- [ ] **Custom roles:** Decide who can create, edit, duplicate, assign, and revoke roles, and how changes affect existing sessions.
- [ ] **Permission catalogue:** Specify read, create, update, delete, export, approve, and administration capabilities for every relevant module.
- [ ] **High-risk actions:** Define who can approve discounts, refunds, invoice corrections, tax changes, stock adjustments, imports, and permission changes.
- [ ] **Policy precedence:** Specify evaluation of multiple role grants, organization restrictions, outlet restrictions, and protected actions.
- [ ] **Offboarding:** Define deactivation, reassignment, session revocation, historical attribution, and account reactivation.
- [ ] **Candidate data:** Agree users, employee profiles, organization memberships, outlet assignments, roles, grants, restrictions, and audit records.

### 4.5 Subscription and platform commercial rules

- [ ] **Plans:** Define subscription plans, eligibility, trials, billing frequency, pricing, and who can change them.
- [ ] **Limits:** Decide whether limits apply to organizations, outlets, employees, terminals, integrations, storage, or features.
- [ ] **Enforcement:** Specify warnings, failed payments, suspension, grace periods, restoration, and treatment of existing restaurant data.
- [ ] **Administration:** Define platform and organization permissions, invoices, reporting, and audit for subscription changes.
- [ ] **Candidate data:** Define plan versions, subscriptions, entitlements, usage if needed, and payment references.

## 5. Stage 3: Menu, catalog, pricing, and sharing

### 5.1 Menu and item data

**Agreed:** The catalog is typed and provider-neutral. Organization menus can be assigned to outlets; outlet-local items and explicit overrides are preserved.

- [ ] **Menu hierarchy:** Specify menus, categories, subcategories, ordering, activation, archiving, and item placement in multiple menus.
- [ ] **Item identity:** Define name, description, item identifier, SKU/PLU, shortcode, lifecycle, search terms, and uniqueness rules.
- [ ] **Classification:** Decide item types, vegetarian or other dietary labels, tax classification, applicable regions, and required fields.
- [ ] **Portion and units:** Define serving size, unit, quantity precision, and how serving size differs from order quantity and ingredient quantity.
- [ ] **Variants:** Define size or portion variants, prices, availability, identifiers, item-level defaults, and variant change effects.
- [ ] **Modifier groups:** Decide required or optional groups, minimum/maximum selections, option prices, defaults, ordering, and unavailable options.
- [ ] **Combos:** Define component choices, price treatment, substitutions, kitchen routing, and recipe linkage when combo support is specified.
- [ ] **Media:** Decide image formats, limits, ownership, permissions, fallback images, and channel-specific requirements.
- [ ] **Preparation:** Specify stations, preparation-time data, instructions, item notes, and routing overrides.
- [ ] **Availability:** Define item and variant on/off state, schedules, timezones, out-of-stock behavior, and channel-specific visibility.
- [ ] **Pricing:** Define organization, outlet, menu, area, variant, and channel price relationships and precedence.
- [ ] **Price history:** Decide effective times, approval, concurrent updates, and how orders retain the price selected at sale.
- [ ] **Shortcodes:** Decide assignment, uniqueness scope, collision handling, shortcuts, inactive items, and permitted outlet overrides.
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
- [ ] **Public templates:** Define sharing eligibility, visible fields, reuse terms, attribution if any, ownership, and revocation behavior.
- [ ] **Private templates:** Define a future permission or consent workflow; until approved, deny cross-organization access.
- [ ] **Customer publication:** Define separate publication controls for customer QR, ordering website, and supported external channels.
- [ ] **Copy semantics:** Define what categories, items, variants, prices, images, recipes, and references are copied or excluded without creating a live link.

## 6. CSV imports and menu-item matching

**Agreed direction:** Plan CSV imports for outlets, employees, and menus in their respective stages. Matching suggestions are a product target; they must not silently merge items.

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
- [ ] **Table states:** Define available, occupied, reserved, cleaning, and other states only after agreeing which are needed.
- [ ] **Assignments:** Decide waiter responsibility, multiple staff, reassignment, and permitted actions by table.
- [ ] **Concurrency:** Define how multiple terminals handle simultaneous table selection, transfer, merge, or updates.
- [ ] **Merge and transfer:** Specify effects on orders, items, KOTs, invoices, payment splits, permissions, and audit history.
- [ ] **Table QR:** Define creation, printing, access to the correct outlet/table, rotation, expiry, revocation, and misuse protection.
- [ ] **Seat/chair QR:** Decide whether and when seat-specific QR is needed and how it relates to an order and table.
- [ ] **Candidate data:** Define layout, areas, table identity, seat relationships, assignments, QR token records, and lifecycle history.

## 8. Stage 5: POS, orders, tax, bills, and payments

### 8.1 Fast POS and order entry

**Agreed:** The first POS targets desktop/touch terminals and tablets, with keyboard operation, touch controls, and item shortcodes.

- [ ] **Screen workflow:** Approve layouts for categories, search, item grid, modifiers, quantity, cart, table, customer, payment, and shortcuts.
- [ ] **Item selection:** Define search behavior, favorites, recent items, disabled or out-of-stock items, and shortcode collisions.
- [ ] **Cart changes:** Specify item additions, notes, variant changes, quantity edits, removal, cancellation, and permissions.
- [ ] **Order sources:** Define dine-in, waiter-assisted, QR, takeaway, restaurant-owned online, and external orders without losing source references.
- [ ] **Order lifecycle:** Define valid transitions, ownership, cancellation, rejection, partial fulfillment, reopening if allowed, and concurrent edits.
- [ ] **Price snapshot:** Define when item name, variant, price, modifier, tax, and menu versions become fixed for the order or bill.
- [ ] **Multi-terminal:** Decide locking or conflict behavior, stale-cart handling, duplicate submissions, and cross-terminal updates.
- [ ] **Operational states:** Define lost connection, failed save, retry, recovery, clear staff feedback, and data that remains safe to retry.
- [ ] **Candidate data:** Define order, line item, selected modifiers, source references, snapshots, status history, actor, and timestamps.

### 8.2 Taxes and charges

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
- [ ] **Printing:** Specify supported printers, station mapping, queueing, retry, reprint labels, duplicate prevention, and unavailable-printer recovery.
- [ ] **Customer receipts:** Define delivery channels, consent, customer details, format, retries, and handling of failed delivery.
- [ ] **Candidate data:** Define invoice, lines, totals, tax snapshots, document settings, issuance, corrections, and receipt delivery history.

### 8.5 Payments, refunds, and day closing

- [ ] **Payment types:** Define cash, card, UPI, gateway and other supported methods, including manual versus provider-confirmed payments.
- [ ] **Split and partial payments:** Decide allocation, remaining balance, overpayment, cancellation, and how split payments relate to split bills.
- [ ] **Provider integration:** Confirm provider choice, credentials, supported operations, fees, settlement timelines, and official access.
- [ ] **Payment states:** Define pending, success, failure, reversal, timeout, retry, and reconciliation behavior without assuming provider states.
- [ ] **Refunds:** Define approval, original-method rules, partial refunds, failed refunds, invoice corrections, and audit.
- [ ] **Cash management:** Define opening balance, cash movements, cash count, discrepancies, reasons, and who can close or reopen a till.
- [ ] **Day closing:** Define outlet business-day boundaries, overnight operation, payment totals, outstanding orders, variance handling, and reporting.
- [ ] **Reconciliation:** Define matching of invoices, payments, settlements, fees, refunds, and imported history without double counting.
- [ ] **Candidate data:** Define payment attempts, transactions, refunds, settlement references, terminal/till activity, close records, and immutable history.

## 9. Stage 6: Kitchen operations and KOT

**Agreed:** A dispatched KOT is amended rather than silently overwritten. Confirmed/fired KOT items are the future inventory-consumption trigger.

- [ ] **Stations:** Define stations, assigned items, station access, printer/KDS routing, fallback, and permitted rerouting.
- [ ] **Ticket structure:** Define multiple tickets per order, item grouping, quantities, preparation notes, and amendment references.
- [ ] **Kitchen states:** Define accepted, preparing, ready, completed, cancelled, and other states only after agreeing the actual workflow.
- [ ] **Preparation start:** Specify the authoritative signal that separates a pre-preparation cancellation from post-preparation wastage.
- [ ] **Amendments:** Define additions, removals, quantity changes, reasons, notifications, and how staff acknowledge changes.
- [ ] **KDS:** Define station filtering, visibility, timers, alerts, acknowledgements, connectivity recovery, and accessibility.
- [ ] **Printing recovery:** Define queue behavior, unavailable printer handling, reprints, and how to avoid duplicate kitchen work.
- [ ] **Event contract:** Define the confirmed/fired item event, identifiers, recipe version reference, delivery guarantees, and duplicate handling before inventory implementation.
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
- [ ] **External changes:** Define how differences are surfaced, reviewed, and accepted or rejected without overwriting canonical data silently.
- [ ] **Order ingestion:** Define acceptance, optional auto-acceptance, timeouts, cancellation, item mapping, source identifiers, and duplicate handling.
- [ ] **Status updates:** Map provider and Billnosh order/kitchen states, failures, retries, and out-of-order messages.
- [ ] **Webhooks:** Define authentication, replay protection, idempotency, retry behavior, monitoring, and credential isolation.
- [ ] **Financial reconciliation:** Define provider sales, commissions, fees, refunds, settlements, and discrepancies using verified provider data.
- [ ] **Candidate data:** Define provider connection, scoped credentials, mappings, publication history, external events, order references, and reconciliation records.

## 12. Stage 9: Reporting and historical invoice migration

### 12.1 Reports

- [ ] **Report catalogue:** Approve reports for sales, taxes, items, categories, outlets, staff actions, discounts, payments, orders, channels, and inventory as available.
- [ ] **Definitions:** Agree the meaning of gross and net sales, discounts, taxes, refunds, cancelled bills, and outstanding balances.
- [ ] **Business day:** Define timezone, overnight trading, closing and reopening behavior, and historical date boundaries.
- [ ] **Permissions:** Define organization, outlet, staff, and platform access for viewing, filtering, downloading, and exporting reports.
- [ ] **Freshness:** Decide whether each report is live or delayed and how incomplete or pending data is shown.
- [ ] **Exports:** Decide formats, large export behavior, sensitive-data masking, audit, retention, and time limits.
- [ ] **Historical data:** Define how imported invoices appear in totals and breakdowns, with visible provenance and no double counting.
- [ ] **Candidate data:** Define report inputs, filters, aggregation rules, provenance, source events, and reconciliation outputs.

### 12.2 Historical invoices from a previous system

**Agreed:** Historical invoices are planned as read-only history included in Billnosh reports, not newly issued invoices. Feasibility depends on authorized source exports.

- [ ] **Source evidence:** Obtain sanitized representative exports and confirm authorized access, available file formats, and source data quality.
- [ ] **Coverage:** Decide date range, outlet mapping, migration cutoff, required detail, and treatment of missing invoice lines or totals.
- [ ] **Source identity:** Define external source, original invoice number, source record identifier, outlet, dates, status, and provenance.
- [ ] **Financial details:** Specify treatment of line items, quantities, taxes, discounts, charges, payments, refunds, and original totals when present.
- [ ] **Missing data:** Define review, reporting limitations, and warnings; never silently fabricate absent amounts or recalculate source totals as if original.
- [ ] **Duplicates:** Define detection across repeated uploads, multiple files, outlets, invoice numbers, and overlap with native Billnosh sales.
- [ ] **Cancelled/refunded records:** Define status mapping, related documents, reporting signs, and accounting treatment with professional review.
- [ ] **Reconciliation:** Agree record counts, date/outlet totals, discrepancy review, approval, and completion evidence before migrated reports are relied on.
- [ ] **Operational safety:** Imported history must not issue new invoices, create payment transactions, trigger KOTs, or deduct stock.
- [ ] **Corrections and removal:** Define who can correct source mapping or withdraw an import while preserving audit and report integrity.
- [ ] **Candidate data:** Define source file, import batch, mapping version, read-only record, provenance, discrepancies, and authorized review history.

## 13. Stage 10: Desktop, offline, printing, and devices

- [ ] **Offline scope:** Decide which orders, menu lookups, KOTs, invoices, payments, and reports are allowed when connectivity is unavailable.
- [ ] **Local data:** Define the SQLite data subset, encryption, permissions, retention, synchronization, and handling of a lost device.
- [ ] **Sync order:** Define operation identifiers, idempotency, ordering, retries, partial failures, and replay after reconnection.
- [ ] **Conflicts:** Define rules for concurrent edits, stale menus or prices, duplicate invoice numbers, stock changes, and human resolution.
- [ ] **Offline finance:** Obtain approval for invoice numbering, payment evidence, tax snapshots, settlement, and later reconciliation.
- [ ] **Hardware:** Define supported terminals, printers, scanners, cash drawers, operating systems, and device ownership.
- [ ] **Printing:** Define local printer discovery, station assignment, failures, duplicate prevention, and recovery.
- [ ] **Desktop lifecycle:** Define packaging, updates, rollback, access revocation, support, and minimum supported versions.
- [ ] **Dependency:** Resolve the documented Stage 10/11 sequencing question before planning offline inventory-dependent behavior.

## 14. Stage 11: Inventory, recipes, purchasing, and central kitchen

### 14.1 Stock, recipes, and consumption

**Agreed:** Record recipe-based theoretical consumption once when an item is confirmed/fired to KOT. Before-preparation cancellation uses a compensating movement; after preparation starts, record applicable wastage. Payment and reprints do not deduct stock.

- [ ] **Ingredients:** Define identifiers, names, categories, locations, units, suppliers, status, and allowed duplicate rules.
- [ ] **Units and conversion:** Define measurement precision, purchase-to-stock and recipe conversions, yields, and conversion changes.
- [ ] **Recipes:** Define ingredients, quantities, serving yield, preparation stages, versioning, effective dates, and approval.
- [ ] **Variants and modifiers:** Define recipe differences for item variants, add-ons, removals, substitutions, and combos.
- [ ] **Consumption event:** Specify transaction boundary, event identity, recipe version, retries, duplicate prevention, and unavailable recipe behavior.
- [ ] **Cancellation:** Define pre-preparation reversal, preparation-start evidence, post-preparation waste, partial quantities, and amendments.
- [ ] **Stock movements:** Define receiving, consumption, returns, transfers, waste, adjustments, audit reasons, and append-only correction records.
- [ ] **Reservation and negative stock:** Decide whether to reserve, warn, block, or allow negative stock and how channels reflect availability.
- [ ] **Stock counts and closing:** Define count frequency, physical versus theoretical stock, variances, approval, closing, and reopening.
- [ ] **Expiry and batches:** Define tracking, allocation, alerts, returns, waste, and handling of missing batch information.
- [ ] **Costing:** Choose costing method, recipe cost, purchase price changes, yield losses, and financial reconciliation rules.
- [ ] **Alerts and forecasting:** Define low-stock thresholds, expiry notices, forecast inputs, recipients, and action ownership.
- [ ] **Candidate data:** Define ingredient, unit, conversion, recipe/version, component, stock location, movement, count, batch, and event reference.

### 14.2 Suppliers, purchasing, and central kitchen

- [ ] **Supplier records:** Define supplier identity, contacts, tax information, product/unit references, terms, and authorized access.
- [ ] **Purchase orders:** Define creation, approval, supplier or central-kitchen destination, status, amendments, cancellation, and partial fulfillment.
- [ ] **Goods receiving:** Define ordered versus received quantities, quality checks, costs, stock movements, and discrepancies.
- [ ] **Supplier invoices:** Define purchase invoice capture, linkage to receipts and orders, payment state, tax treatment, and audit.
- [ ] **Returns:** Define damaged goods, supplier return, central-kitchen return, stock effects, credit documents, and approvals.
- [ ] **Transfers:** Define requests, dispatch, in-transit status, receipt, shortages, loss, and source/destination permissions.
- [ ] **Central kitchen:** Define production, yield, requests, fulfillment, multiple outlet allocation, stock ownership, and routing.
- [ ] **Price comparison:** Define supplier data sources, update frequency, comparison basis, permissions, commercial access, and verification.
- [ ] **Invoice extraction:** Define authorized file sources, extraction quality, human review, sensitive-data handling, and reconciliation before stock or accounts change.
- [ ] **Candidate data:** Define supplier, purchase order and lines, receipt, supplier invoice, transfer, production batch, return, and review records.

## 15. Stage 12: Mobile owner and staff applications

- [ ] **Users and tasks:** Decide which owner, manager, waiter, kitchen, or other staff actions are supported in the mobile application.
- [ ] **API reuse:** Specify authorized API contracts, shared behavior, notification needs, and how mobile respects organization/outlet permissions.
- [ ] **Device support:** Decide operating-system versions, distribution, updates, accessibility, device security, and support.
- [ ] **Offline mobile:** Decide whether mobile workflows need offline behavior or require a connection.
- [ ] **Cashier on phones:** Decide separately whether and when a full phone POS is needed; it is not part of the initial POS target.

## 16. Stage 13: Broader invoicing and accounting

- [ ] **Scope boundary:** Decide which functions belong to restaurant POS billing versus the later accounting and invoicing phase.
- [ ] **Document types:** Define estimates, sales orders, delivery documents, purchase invoices, returns, credit notes, and debit notes as applicable.
- [ ] **Balances and reconciliation:** Define customer/supplier balances, payment allocation, bank/provider reconciliation, and exception handling.
- [ ] **Accounting integration:** Decide required exports or external accounting systems, official access, mapping, retries, and reconciliation.
- [ ] **Statutory requirements:** Obtain qualified review of GST, numbering, retention, e-invoicing, filing, and jurisdiction-specific obligations.
- [ ] **Historical records:** Define how migrated historical documents are distinguished from new documents without duplicating sales or balances.
- [ ] **Candidate data:** Define document types, numbering, lines, linked corrections, balances, settlements, and audit history after scope approval.

## 17. Additional implementation targets: stage placement still open

All areas in this section are product targets, but their delivery stages, detailed requirements, and MVP inclusion have not been approved.

### 17.1 Customers, loyalty, campaigns, and feedback

- [ ] **Customer profiles:** Define permitted customer fields, identity matching, duplicates, organization/outlet visibility, and purchase history.
- [ ] **Privacy and consent:** Decide collection purposes, consent records, communication preferences, retention, deletion, and access.
- [ ] **Loyalty:** Define points or wallet behavior, earning, redemption, expiration, refunds, fraud controls, and outlet scope.
- [ ] **Campaigns:** Define segments, eligibility, content approval, communication channels, opt-out, budgets, and delivery limits.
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

## 18. Cross-cutting schema, API, and reliability decisions

**Agreed architecture:** Rust owns business rules, permissions, money, and state. PostgreSQL is the primary database. The frontend and backend are independently developable. Orders, bills, KOTs, and payments are separate concepts.

- [ ] **Schema ownership:** For each approved module, identify domain owner, records, relationships, required/optional fields, constraints, and deletion behavior.
- [ ] **Tenant isolation:** Define how every read, write, import, report, job, and event uses server-resolved organization and outlet scope.
- [ ] **Keys and integrity:** Apply the existing UUIDv7, exact-decimal, UTC timestamp, and tenant-key conventions; decide module-specific uniqueness and foreign keys.
- [ ] **Financial history:** Define immutable invoice and payment snapshots, rounding, correction links, and reconciliation boundaries.
- [ ] **Lifecycle records:** Define states, allowed transitions, timestamps, actors, reasons, and history for each business object.
- [ ] **Transactions:** Decide what must succeed atomically, especially invoice issuance, payment state, order events, and inventory movements.
- [ ] **Idempotency:** Specify operation identifiers and safe retries for payments, imports, provider events, KOT consumption, and other sensitive actions.
- [ ] **Concurrency:** Define conflict detection and recovery for simultaneous staff, terminals, imports, and asynchronous updates.
- [ ] **Migrations:** Specify forward-compatible database changes, data backfills, deployment sequence, rollback approach, and retention.
- [ ] **API contracts:** Agree endpoints only when their module is approved, including actor, scope, request/response, validation, errors, and audit.
- [ ] **API conventions:** Decide versioning, pagination, filtering, uploads, request IDs, rate limits, compatibility, and deprecation.
- [ ] **Generated types:** Define the Rust OpenAPI export and generated TypeScript client workflow without hand-written duplicate contracts.
- [ ] **Real-time:** Define authorized subscriptions, event contents, reconnect, revocation, missed events, and re-fetch behavior.
- [ ] **Background jobs:** Define queue ownership, retries, limits, monitoring, idempotency, and failure handling when a job is needed.
- [ ] **Outbox and row-level security:** Decide whether to adopt the proposed transactional outbox and database row-level security; neither is implemented.
- [ ] **Observability:** Define request correlation, logs, metrics, alerts, operational dashboards, and exclusion of secrets or unnecessary personal data.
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
- [ ] **Validation policy:** Use relevant existing checks and report limitations; do not create test cases or test files until explicitly requested.
- [ ] **Go-live decision:** Confirm approved workflows, financial reconciliation, access isolation, backups, support, and unresolved risks before live operation.

## 20. Working through the checklist

1. Select the next roadmap stage and identify the specific items needed for that stage.
2. Discuss unresolved product behavior, schema concepts, permissions, edge cases, dependencies, and acceptance criteria with the user.
3. Record approved decisions and update the existing product plan, decision register, roadmap if necessary, and this checklist together.
4. Obtain required wireframe and implementation approval before writing business functionality.
5. Implement only the approved scope, reuse existing functionality, validate with appropriate existing checks, and report limitations.
6. Demonstrate and obtain review; then wait for the next instruction before starting another scope.
