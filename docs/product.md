# Billnosh product requirements

[Documentation home](README.md) | [Roadmap](workflows/roadmap.md) |
[Decisions](architecture/decisions.md) |
[Product and implementation plan](workflows/product-plan.md)

## Vision and scope

**Agreed direction:** Billnosh is a multi-tenant restaurant operations and POS
SaaS, not a single-restaurant billing site. A business can manage at least one
and potentially many outlets from one account. Each outlet manages its own
operations while authorized business users can see the outlets assigned to
them. One user account may belong to multiple businesses (for example, an
accountant serving several restaurants) with separate roles in each. The
initial deployment direction is central cloud SaaS. India and GST are the
initial market and tax context; the design must allow future jurisdictions
and changed rules. Billnosh's own source code is proprietary.

**Current:** No product module below is implemented. The details are
requirements and planning inputs, not an approved schema or implementation.
The detailed product decisions, staged delivery plan, assumptions,
and open decisions are in the [product and implementation plan](workflows/product-plan.md).

## Users and access

- Platform super admin: provision organizations, manage subscriptions and
  platform settings, and use persistent, audited cross-tenant access.
- Business owner and business administrator: manage the business, authorized
  outlets, settings, staff, and business-wide reporting.
- Outlet manager: manage permitted outlet operations and staff.
- Accountant: access permitted financial and tax reports and workflows.
- Cashier: create orders and bills and accept permitted payments.
- Waiter: create and update permitted or assigned orders and tables.
- Kitchen manager and kitchen staff: see assigned stations or tickets and
  update permitted preparation states.
- Delivery manager: manage permitted delivery operations and integrations.

Custom roles and granular permissions at business and outlet scopes are
required. Employees may hold multiple roles at organization and assigned-outlet
scopes. Grants combine additively, but organization policy restrictions win.
The exact permission catalogue and private-menu sharing rules remain open.
The backend must enforce access independently of the UI. See the
[roles and permissions guide](security/roles-and-permissions.md).

Organization provisioning is performed by a platform superadmin or authorized
platform admin. The initial owner receives temporary credentials that must be
replaced at first sign-in, then completes organization setup, creates outlets,
employees, roles, permissions, and menu assignments. POS employee scope does
not include attendance, shifts, leave, or payroll at this time.

## Product and delivery plan

The [product and implementation plan](workflows/product-plan.md) records the
confirmed organization/outlet hierarchy, menu inheritance/sharing, POS device
and speed requirements, tax/coupon behavior, invoice/KOT correction rules,
invoice-to-inventory integration, provisional effort bands, and open blockers.
The [restaurant capability baseline](workflows/capability-baseline.md) maps
planned features and unresolved operational details to delivery stages.

## Functional requirements

The [policy handoff](workflows/product-plan.md#commercial-financial-and-compliance-policies)
distinguishes three confirmed requirements from their open implementation
details: superadmin pricing with custom subscriptions and trials (D41),
reference-based restaurant credit, refunds, discounts and waivers (D42),
and superadmin-managed GST, invoicing and statutory fields (D43).

| Area                       | Intended capabilities                                                                                                                                                                                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Platform and subscriptions | Business administration, plans, subscription status and limits, platform settings, usage, and reports.                                                                                                                                                                                               |
| Businesses and outlets     | Business registration/profile/settings; multiple outlets with contact details, operating hours, tax configuration, staff, and outlet-level settings and reports.                                                                                                                                     |
| Employees and access       | Invitations, profiles, activation/deactivation, role and permission assignment, outlet membership, and activity history.                                                                                                                                                                             |
| Menus and products         | Typed categories/items, variants, priced modifiers/add-ons, time and channel availability, shortcodes, outlet assignments, pricing overrides, and menu publication. Public template imports are independent copies; private-menu authorization remains open.                                         |
| Floors and tables          | Multiple floors, table shapes/positions/capacity, seats, drag-and-drop layout, assignment, table status, merge/transfer, and QR codes.                                                                                                                                                               |
| POS and billing            | Touchscreen/keyboard-fast item selection, shortcodes, quantity entry, cart, table/customer selection, taxes, discounts/coupons, service charges, bills, receipts, corrections, refunds, and payment workflows.                                                                                       |
| Orders                     | One order management model for dine-in, waiter-assisted, QR, takeaway, restaurant-owned online, and external delivery sources; retain source and external references separately.                                                                                                                     |
| Kitchen                    | Station routing, multiple kitchen order tickets (KOTs) per order, item and ticket preparation status, notifications, printing, and a kitchen display system (KDS) with timers and station filters.                                                                                                   |
| Customer ordering          | Scan a table QR code, browse menus, customize a cart, place orders, and track status; securely associate QR tokens with the correct outlet and table.                                                                                                                                                |
| Takeaway                   | Customer and pickup details, preparation and payment status, and handover.                                                                                                                                                                                                                           |
| Payments                   | Cash, card, UPI, online gateways, split/partial payments, and refunds; keep integrations separate from billing.                                                                                                                                                                                      |
| Integrations               | Isolated adapters for Zomato, Swiggy, and other food portals where permitted; provider-specific menu mapping/publishing, incoming-order normalization, status sync, failure handling, and reconciliation. Provider access and agreements are not assumed.                                            |
| Inventory and purchasing   | Recipe-linked consumption at invoice finalization, ingredients, suppliers, purchasing/receiving, outlet and central-kitchen transfers, wastage, expiry/batches, forecasting, costing, and reports. Full discussed inventory is a pilot target; it is not implemented.                                |
| Invoicing and accounting   | Restaurant POS bills plus a separately phased broader invoicing/accounting area for sales and purchase documents, returns/notes, balances, and reconciliation. Statutory and accounting scope needs qualified review.                                                                                |
| Reports                    | Daily, outlet and business sales, payments, tax, product performance, order source, employee performance, and business performance.                                                                                                                                                                  |
| Data migration             | Planned CSV imports for outlets, employees, and menus; historical external invoices as read-only history included in reports. Formats, validation, and reconciliation require approval.                                                                                                              |
| Additional capabilities    | Customer loyalty, campaigns, feedback, reservations, token management, self-service kiosks, customer ordering website, supplier-price comparison, invoice extraction, and AI-assisted features are product targets. Detailed scope, delivery stages, privacy, and provider dependencies remain open. |

## Future expansion

The pilot targets full discussed inventory and purchasing, printing, full
cashier POS on phones, and offline core POS for menus, orders, KOTs, invoices,
cash, and printing. Recipe consumption is triggered at invoice finalization,
even if unpaid, not by KOT dispatch, payment, or reprinting. The implementation
sequence, offline inventory behavior, supported hardware, and phone delivery
approach remain open. See the [product plan](workflows/product-plan.md) for
movement, cancellation, wastage, procurement, and multi-outlet requirements.

## Important workflow boundaries

Orders, bills, KOTs, and payments are separate concepts. An order can have
multiple tickets and payment activity; actual cardinalities and split-bill
rules require design. Cancellation, rejection, partial fulfillment, refunds,
and different order sources must not be forced into one linear state machine.
Issued invoices are corrected/voided through auditable records rather than
silently overwritten; dispatched KOT changes are amendments. Financial totals,
inventory movements, and authorization are authoritative in Rust, not the
frontend. See [database](database/README.md),
[security](security/README.md), and the
[restaurant workflows](workflows/restaurant-operations.md).

## Non-functional requirements

Open-source first with license review; tenant isolation; financial integrity;
auditable important actions; accessible, responsive UI; fast and touch-friendly
POS; readable KDS; safe retries; pilot offline readiness;
and independent frontend/backend development. Availability, performance,
retention, privacy, localization, and compliance targets remain to be agreed.
