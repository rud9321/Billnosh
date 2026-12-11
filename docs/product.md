# Billnosh product requirements

[Documentation home](README.md) | [Roadmap](workflows/roadmap.md) |
[Decisions](architecture/decisions.md)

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

## Users and access

- Platform super admin: manage businesses, subscriptions, platform settings,
  usage, and platform-wide reports.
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
required. These descriptions are examples, not a finalized permission matrix;
the exact role grants, platform-admin boundaries, and ownership rules need
approval. The backend must enforce access independently of the UI.

## Functional requirements

| Area                       | Intended capabilities                                                                                                                                                                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Platform and subscriptions | Business administration, plans, subscription status and limits, platform settings, usage, and reports.                                                                                                                                             |
| Businesses and outlets     | Business registration/profile/settings; multiple outlets with contact details, operating hours, tax configuration, staff, and outlet-level settings and reports.                                                                                   |
| Employees and access       | Invitations, profiles, activation/deactivation, role and permission assignment, outlet membership, and activity history.                                                                                                                           |
| Menus and products         | Categories, descriptions, images, variants, add-ons/modifiers, taxes, prices, availability, and authorized outlet-specific overrides of a business menu.                                                                                           |
| Floors and tables          | Multiple floors, table shapes/positions/capacity, seats, drag-and-drop layout, assignment, table status, merge/transfer, and QR codes.                                                                                                             |
| POS and billing            | Search and customize products, cart, table and customer selection, discounts, taxes, service charges, bills, receipts, cancellation, refunds, and payment workflows.                                                                               |
| Orders                     | One order management model for dine-in, waiter-assisted, QR, takeaway, restaurant-owned online, and external delivery sources; retain source and external references separately.                                                                   |
| Kitchen                    | Station routing, multiple kitchen order tickets (KOTs) per order, item and ticket preparation status, notifications, printing, and a kitchen display system (KDS) with timers and station filters.                                                 |
| Customer ordering          | Scan a table QR code, browse menus, customize a cart, place orders, and track status; securely associate QR tokens with the correct outlet and table.                                                                                              |
| Takeaway                   | Customer and pickup details, preparation and payment status, and handover.                                                                                                                                                                         |
| Payments                   | Cash, card, UPI, online gateways, split/partial payments, and refunds; keep integrations separate from billing.                                                                                                                                    |
| Integrations               | Isolated adapters for Swiggy, Zomato, and other providers where permitted; incoming orders, normalization, acceptance/rejection, supported menu/status sync, failure handling, and reconciliation. Provider access and agreements are not assumed. |
| Reports                    | Daily, outlet and business sales, payments, tax, product performance, order source, employee performance, and business performance.                                                                                                                |

## Future expansion

Future inventory and purchasing include ingredients, recipes, consumption,
suppliers, purchase orders, goods received, stock transfers, adjustments,
wastage, expiry, and low-stock notifications. Prefer a movement ledger with
correction entries as a design direction, rather than only mutable balances.
Tauri desktop, SQLite offline operations and printing, React Native/Expo
mobile, and advanced analytics are later-stage targets. Offline sync is not
implemented merely by packaging the web app.

## Important workflow boundaries

Orders, bills, KOTs, and payments are separate concepts. An order can have
multiple tickets and payment activity; actual cardinalities and split-bill
rules require design. Cancellation, rejection, partial fulfillment, refunds,
and different order sources must not be forced into one linear state machine.
Financial totals and authorization are authoritative in Rust, not the
frontend. See [database](database/README.md) and [security](security/README.md).

## Non-functional requirements

Open-source first with license review; tenant isolation; financial integrity;
auditable important actions; accessible, responsive UI; fast and touch-friendly
POS; readable KDS; automated tests; safe retries; future offline readiness;
and independent frontend/backend development. Availability, performance,
retention, privacy, localization, and compliance targets remain to be agreed.
