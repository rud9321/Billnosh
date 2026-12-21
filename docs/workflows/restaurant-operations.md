# Billnosh restaurant workflows

[Documentation home](../README.md) | [Product requirements](../product.md) |
[Roadmap](roadmap.md) | [Database](../database/README.md) |
[Product plan](product-plan.md)

**Status:** The flows below are planning scenarios, not implemented
functionality or finalized state machines. Approve permissions, transition
rules, financial treatment, and UI before implementation.

## Business and outlet setup

1. A platform superadmin or authorized platform admin provisions the
   organization and initial owner.
2. The owner receives temporary credentials and must replace them at first
   sign-in. Credentials must be random, single-use, short-lived, and securely
   delivered; never use a shared organization login.
3. The owner completes organization details, chooses platform-default or
   organization-specific tax settings, creates outlets, assigns menus and
   policies, creates employees, and assigns organization/outlet roles.
4. An employee can hold multiple roles. Grants combine additively, while
   organization restrictions win. Employees can switch only among assigned
   outlets; the API checks membership and permission on every request.
5. Platform superadmin access is persistent, cross-tenant, and audited. It is
   separate from organization roles.

An organization may have outlets with distinct operating hours, menus, local
items, permitted overrides, tables, and staff. Subscription limits, ownership
transfer, and some invitation/recovery details remain open.

## Organization menus and outlet menus

An organization creates typed menus and assigns them to all or selected
outlets. Organization changes propagate to inherited items. Outlets may add
local products and explicit local overrides; organization updates preserve
those local records and overrides.

The menu model is planned to cover categories, item names/descriptions,
variants, modifier groups/add-ons with separate prices, dietary/tax
classification, outlet/channel prices, availability schedules, images,
preparation station/time, inventory recipe links, and item shortcodes.
Serving/portion size, recipe quantity, available stock, and ordered quantity
are separate concepts.

An organization can mark a menu shareable/public so another organization can
copy it as an independent menu. Sharing a template is separate from publishing
a customer-facing QR/online menu. Permission rules for accessing private
menus are not finalized; private menus must not be exposed cross-tenant until
they are approved.

Billnosh is the catalog source of truth. Zomato, Swiggy, and other providers
receive channel-specific menu mappings only after official API access is
confirmed. External edits are shown for review and are not silently imported.

## Restaurant layout and QR

Floor configuration includes floors, tables, shapes/positions, capacity,
seats, waiter assignment, merges/transfers, and QR association. Table QR is the
first target; seat/chair QR is optional later. A QR token is validated against
the correct outlet and table; it is not an authorization credential for staff.

## Fast POS selection and billing

The back-office menu editor and POS item picker are separate screens backed by
the same catalog. The first POS device targets are desktop/touchscreen
terminals and tablets. Keep the workflow consistent while adapting its layout;
support keyboard operation and touch-friendly controls.

Planned fast selection includes category browsing, search, favorites/recent
items, item shortcodes, quantity entry, quick variants/add-ons, a visible cart,
and clear unavailable states. Organization maximum discounts are hard outlet
ceilings. Organization coupons can target all or selected outlets and outlets
may add stricter local rules. Basic manual discounts and simple coupon codes
are planned for the POS MVP; coupon channels and stacking are open.

Organization invoice/KOT templates and settings can be shared with outlets.
Safe edits are allowed before invoice finalization or KOT dispatch. A finalized
invoice is corrected/voided through an auditable record; a dispatched KOT is
changed through an amendment, not silent overwrite.

## Dine-in and waiter-assisted service

1. A permitted staff member selects the authorized outlet and table and
   creates or updates an order with selected products and modifications.
2. The system routes approved items to appropriate kitchen stations and may
   create multiple tickets for an order.
3. Kitchen staff see permitted tickets, update item preparation, and mark work
   ready. Front-of-house users coordinate service and table status.
4. Billing and payment workflows settle the order under approved split-bill,
   payment, discount, tax, refund, and receipt rules.

Do not assume kitchen preparation, service, order completion, billing, and
payment always have the same lifecycle or happen in one order. Changes,
cancellations, partial fulfillment, transfers, and reprints need separate
rules and permissions. Financial and inventory events must be idempotent and
must not be repeated by retries or reprints.

## QR ordering

A customer scans a table QR code that opens
`/order/[businessSlug]/[outletSlug]` with a table token, views that outlet's
menu, selects and customizes items, places an order, and tracks its status.
The token, not the URL path, identifies the table and must be validated by the
API against the outlet. Expiry, rotation, abuse protection, and transfer
behavior remain to be designed. Customer-facing publication is a separate
menu setting from organization-to-organization template sharing.

## Takeaway, online, and delivery

Takeaway includes customer and pickup details, preparation, payment, and
handover. Restaurant-owned online orders and external provider orders feed
the intended unified order model while retaining their source and external
references. Isolated adapters handle provider-specific messages and supported
status/menu synchronization. Provider access, webhook verification, retries,
reconciliation, and commercial terms must be confirmed.

## Events and recovery

Illustratively, an order might be created, confirmed, sent to a kitchen,
prepared, marked ready, served or handed over, and completed. Cancellation,
rejection, partial fulfillment, or refunds can change that path. The exact
states and rules remain open. Orders, bills, tickets, and payments must remain
separate concepts.

Real-time notifications must not be the only copy of business state.
Authorize clients and design persistence, retries, reconnect, duplicate
handling, and recovery. Later offline workflows require explicit local
persistence, queues, conflict handling, printing, idempotency, and reconciliation
after reconnection; they are not currently available.

## POS-to-inventory flow

For recipe-linked items, record theoretical ingredient consumption when the
order item is confirmed/fired to KOT. The operation must be idempotent: a
replayed KOT event, bill settlement, receipt print, or reprint must not deduct
stock again. If canceled before preparation, record a compensating movement;
if preparation has started, record the relevant wastage rather than returning
consumed ingredients to available stock. Preserve the recipe version used.

The intended full inventory scope includes ingredients and unit conversions,
recipes/yields, suppliers, purchasing/receiving, outlet and central-kitchen
stock, transfers, stock counts, adjustments, wastage, expiry/batches,
low-stock alerts, forecasting, costing, and reports. Reservation and
negative-stock policies remain open. See the [product plan](product-plan.md)
before specifying inventory schemas or implementation tasks.

## Imports and historical invoices

CSV imports for outlets, employees, and menus are planned in their respective
stages. Upload, mapping, preview, validation, confirmation, and row-level
feedback are proposed; permission, duplicate, update, and partial-failure rules
still need approval. Employee imports must not bypass secure onboarding.

Historical invoices from an external system are planned as read-only history
included in reports, subject to verified exports and approved reconciliation.
They must not issue invoices, create payments, or deduct stock. Their exact
source mapping, reporting treatment, cutoff, and handling of missing data and
duplicates remain open. See the [product plan](product-plan.md).
