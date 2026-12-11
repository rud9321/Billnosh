# Billnosh restaurant workflows

[Documentation home](../README.md) | [Product requirements](../product.md) |
[Roadmap](roadmap.md) | [Database](../database/README.md)

**Status:** The flows below are planning scenarios, not implemented
functionality or finalized state machines. Approve permissions, transition
rules, financial treatment, and UI before implementation.

## Business and outlet setup

An owner registers a user account, creates a business, configures business
details, creates at least one outlet, and invites staff. A business may have
multiple outlets with different operating hours, tax configuration, menus,
prices, floor plans, and staff. One user account can belong to several
businesses (for example, an accountant serving several restaurants) and picks
the active business and outlet in the UI; the API still checks membership on
every request. Staff access is limited to authorized business and outlet
scopes. Invitation flow, subscription limits, and ownership transfer remain
open decisions.

## Menu and layout

An authorized user maintains menu categories and products, including variants,
modifiers, availability, pricing, and taxes. An outlet may override permitted
prices and availability. Floor configuration includes floors, tables, shapes,
positions, capacity, seats, waiter assignment, merges/transfers, and QR
association. The exact override and transfer rules require approval.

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
rules and permissions.

## QR ordering

A customer scans a table QR code that opens
`/order/[businessSlug]/[outletSlug]` with a table token, views that outlet's
menu, selects and customizes items, places an order, and tracks its status.
The token, not the URL path, identifies the table and must be validated by the
API against the outlet. Expiry, rotation, abuse protection, and transfer
behavior are unresolved. Define when an order is accepted and which customer
data may be shown before building public flows.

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
