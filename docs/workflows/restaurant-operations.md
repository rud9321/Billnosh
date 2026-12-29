# Billnosh restaurant workflows

[Documentation home](../README.md) | [Product requirements](../product.md) |
[Roadmap](roadmap.md) | [Database](../database/README.md) |
[Product plan](product-plan.md)

**Status:** The flows below are planning scenarios, not implemented
functionality or finalized state machines. Approve permissions, transition
rules, financial treatment, and UI before implementation.

## Reference material and interpretation

The user supplied a detailed restaurant-app analysis on 23 December 2026.
The notes report demonstrations, spoken claims, partner-provided functions,
user-proposed requirements, and illustrative examples. They are research
inputs, not independent verification, approved UI designs, provider contracts,
or authorization to implement. Video files, URLs, and recording dates were not
supplied; timestamps below identify positions reported in the notes and cannot
be independently checked from this document.

The user also supplied additional video notes on 23 December 2026. They
combine multiple demonstrations, repeated descriptions, examples, and
Stage 1 recommendations; video identities, URLs, and recording dates are not
supplied. Do not combine their timestamps into one timeline or treat a
demonstrated screen, provider capability, historical commercial claim, or
recommendation as a Billnosh commitment. The scenarios below incorporate
distinct details without adopting the reference interface or business rules.

Public product pages and operational guides were also reviewed on 23 December
2026 for billing, menu management, inventory, online orders, reporting, staff
rights, offline operation, day-end reconciliation, and migration. These are
useful restaurant-workflow references, not a complete technical specification
or independent confirmation of every advertised feature. A guide's advice,
illustrative numbers, commercial claims, and another product's configuration
do not establish Billnosh defaults, legal obligations, provider access, or
approval to implement. Detailed source links are not included here under the
project's naming restriction.

The user has separately agreed that inventory consumption is triggered at
invoice finalization even when unpaid. Where the source notes say billing
deducts stock, this is the more precise Billnosh decision. Open choices,
including cancellation, wastage, and invoice-correction treatment, remain
open. Prioritize individual capabilities through the existing roadmap.

## Pilot evidence and acceptance targets

Desk review, 23 December 2026. Public reference guides describe different
editions. They are not a Billnosh compatibility certificate, SLA or field
measurement. Source titles below identify the guides without vendor branding.
No equipment, live outlet, provider account or merchant agreement was inspected.

### Device and printer coverage

| Public reference evidence                                                                                                                                                                                                                                                | Billnosh pilot recommendation (D5/D32/D39)                                                                                                                                                                     | Still required before listing as supported                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| POS Types comparison, 16 July 2026: phone-only Android edition covers takeaway, billing and KOT, not offline or tables. Android POS describes a 7-inch or larger device or all-in-one terminal, one billing device, basic tables and up to five days of offline billing. | O02/M02: retain full cashier scope on phones. Include an Android phone, tablet and integrated touch terminal in the candidate fleet. Do not inherit a phone restriction, five-day guarantee or tablet minimum. | Record OS and browser/app versions, usable viewport, local persistence, background resume, cash, table rounds and print path per device. iPhone/iPad parity is unverified.       |
| Local Hardware & Setup Guide, 8 July 2026: Windows 11+ bridge, SSD and UPS; desktop clients on Windows/Mac. The local edition uses a site server.                                                                                                                        | L01-L07: start with a Windows desktop/terminal, keyboard and touch, plus tablet and phone. Keep central SaaS and offline clients. A dedicated outlet server is not selected.                                   | Establish concurrent terminal count, device ownership, local network dependencies, uptime during power loss and update/recovery behavior.                                        |
| Hardware Integration guide: 80 mm thermal receipts, kitchen printers by station, LAN, USB and Bluetooth; Epson, TVS and Bixolon are named families.                                                                                                                      | B03/K01/K04/L04: prioritize wired LAN for kitchen stations, USB for fixed counters and Bluetooth only on compatible mobile setups. Evaluate ESC/POS support per model.                                         | Identify exact model, firmware, driver, connection, paper width, supported scripts, cutter, drawer and status signals. No blanket brand, 58 mm or browser-direct printing claim. |

Record each combination as **candidate**, **observed**, **accepted** or
**unsupported**, with outlet, operator, date and evidence. All combinations
above are candidates. A WAN outage with a working LAN is different from a
printer outage: persist the job locally, display failed or unknown delivery,
and require an attributed recovery action when acknowledgement is uncertain.
Never promise exactly one physical copy from an unacknowledged printer.

### Operating day by venue

Start with individual sign-in, outlet and menu version, pending sync, printer
readiness and cash float. End with open tickets, unpaid balances, counted
cash, settlement exceptions, stock variance and authorized close. Apply these
proposed variations within the existing scope; not every venue needs every
feature. The reference POS overview, cafe operations guide, food-court guide
(9 July 2026) and bakery product page informed this mapping.

| Venue                                            | Service path and exception to resolve                                                                                                                                                    | Ledger                      |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| QSR, cafe, juice counter, food truck             | Counter or takeaway, rapid modifiers, beverage/food station split, pickup handoff. Keep the original order if printing fails.                                                            | O, K, Q04                   |
| Table service, fine dining, bar or brewery       | Waiter or QR, multiple rounds, station routing, transfers, split bills and mixed tenders. Preserve dispatched rounds; review regulated items and jurisdiction separately.                | D, O, B, P, K, Q            |
| Pizzeria, delivery restaurant, cloud kitchen     | Map variants and add-ons across owned web, messaging and aggregators; accept, route, mark ready, hand to rider and match payout. Preserve one order on repeated notifications.           | C, Q, I, R                  |
| Food court or canteen                            | Identify counter, station and collection point; reconcile each till. Keep approved deferred payment distinct from prepaid wallets. Tokens and wallets are not automatically pilot scope. | O, P, K, R; X03 conditional |
| Bakery, sweet shop, dessert or ice cream counter | Distinguish piece, weight and recipe units, batch expiry, daily waste and pickup. Confirm scale integration separately from quantity precision.                                          | C, Q04, N, U                |
| Multi-outlet chain or central kitchen            | Publish inherited menus, preserve local overrides, dispatch and receive stock, reconcile shortages and report by authorized outlet.                                                      | C, N, U, R                  |

### Proposed measurable pilot gates

The public POS selection guide suggests billing in under four seconds;
the cafe guide describes a different end-to-end journey. Neither supplies
comparable percentile evidence. The following are **Billnosh proposals**,
not vendor measurements, contractual promises or completed validation.

| Measure                        | Proposed threshold and boundary                                                                                                                                                                                                                                                           |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cash invoice                   | 95th percentile under 4 seconds from final confirmation to durable issue and receipt queued, excluding physical paper travel. Measure online and offline separately where legal issuance is permitted.                                                                                    |
| Kitchen dispatch               | 95th percentile at most 2 seconds from accepted dispatch to visible KDS ticket or station queue acknowledgement on a healthy LAN. Measure physical print completion separately.                                                                                                           |
| Failure visibility             | Within 10 seconds of detected printer failure or timeout, show failed/unknown status, station and recovery owner; no automatic redispatch of food.                                                                                                                                        |
| Offline recovery               | Proposed initial observation: 2 hours of WAN loss and 100 queued operations per terminal. After stable reconnect, every operation acknowledged or explicitly flagged within 5 minutes. No silent loss, duplicate issue or repeated consumption. This is not the maximum supported outage. |
| Financial and access integrity | Zero unauthorized outlet disclosures, duplicate financial effects or unexplained missing entries. Every close variance has a reason, responsible person and disposition; a pending provider payout is not a failed payment.                                                               |

For each target combination record the observed busiest 15-minute order
volume, concurrent terminals, items per order, station count, network state
and sample size. Collect at least 100 observations per timed flow and mode
over representative peak periods before reporting a percentile; sort elapsed
times and take the value at rank `ceil(0.95 * count)`. Report failures and
timeouts separately, never as successes. Missing evidence means unvalidated.
The outlet manager and engineering lead review results before G; a material
coverage reduction or service commitment requires D44 approval.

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

The reference describes staff-specific sign-in using an ID or mobile number
and password, as well as a numeric PIN-pad interface and local-language
support. These are observations to evaluate, not an approved alternative
authentication scheme; PIN security, supported languages, and their place in
the onboarding flow need separate approval.

The additional notes propose an emailed one-time setup link for an owner and
postponing subscription plans, CSV imports, and ownership transfer from Stage

1. These remain recommendations, not user decisions. An owner-selected
   password setup link must be evaluated against the agreed temporary-credential
   and mandatory-replacement workflow before changing it. CSV imports are
   planned for consideration at the last stage; exact timing and inclusion
   remain open. Superadmin MFA is now required under D40; its details still need
   design.

The notes also describe separate staff profiles, biller-specific discount
rights, language preferences, and restricting a biller to permitted dining
areas. Evaluate area or table restrictions within an assigned outlet, action
limits, and attribution to biller, waiter, or captain. These must not grant
access beyond organization/outlet permissions. Details, including how
multiple staff share responsibility and whether a separate staff app is
needed, remain open. Attendance, shifts, leave, and payroll remain outside the
current employee-management scope.

Public guidance describes limiting routine billers to their operational tasks
and reserving sensitive actions for authorized managers or owners. For
Billnosh, evaluate separate grants for order entry, kitchen dispatch,
settlement, discount approval, refunds, tax settings, reports, and user
administration. Record the individual actor on a shared terminal; exact role
templates, approval handoff, outlet/area scope, and safeguards are still open.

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

The notes illustrate beverage and main-course groups, separately priced
variants such as butter/oil preparations, add-ons such as extra chutney or
onions, and kitchen notes such as reduced spice. They also describe separate
dine-in, takeaway, online, outlet, and area prices. These examples inform
requirements; field definitions and pricing precedence remain open.

Public product material also describes separate menus and prices by dining
area, item-level variants/add-ons, and channel availability and schedules.
Define how an area or channel selects the appropriate version, how outlet
overrides interact, and whether a moved table or changed menu affects an
already-open order. Preserve existing invoice snapshots and review any
external channel's actual supported fields before publishing.

The notes describe an external-menu update flow: open menu management and
discount settings, choose a provider, select a menu-update action and update
type such as discount, then submit. Offer creation, eligibility, publication,
provider menu updates, application, and redemption are distinct steps.
Provider support, field mappings, terminology, and synchronization behavior
must be verified. Reported tutorial positions: trigger requirement 0:10–0:16,
menu navigation 0:30–0:39, and update after an offer 1:05–1:14.

## Restaurant layout and QR

Floor configuration includes floors, tables, shapes/positions, capacity,
seats, waiter assignment, merges/transfers, and QR association. Table QR is the
first target; seat/chair QR is optional later. A QR token is validated against
the correct outlet and table; it is not an authorization credential for staff.

The additional notes describe areas such as a dining room, basement, bar, or
party hall, with table status, order start time, item count, running amount,
assigned staff, and guest/cover count displayed during service. Define the
meaning and visibility of each value, handling of multiple orders and
transfers, and refresh/stale-data behavior. A guest count is distinct from
table capacity and the number of items ordered.

## Fast POS selection and billing

The back-office menu editor and POS item picker are separate screens backed by
the same catalog. Pilot device targets include desktop/touchscreen terminals,
tablets, and phones with full cashier POS. Keep the workflow consistent while
adapting its layout; support keyboard operation and touch-friendly controls.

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

The reference illustrates a table layout beside an active order/billing
panel, a numeric item shortcut such as `1`, dine-in/delivery/pickup selection,
search, quantity and price calculation, customer details, e-bills, due
payments, a cash drawer, and day-end reconciliation. This is a workflow
reference, not an approved Billnosh layout or set of finalized rules.

Additional reference scenarios to evaluate:

- Find items through favorites, categories, numeric or alphabetic shortcuts,
  or name search; enter a large quantity directly rather than incrementing
  repeatedly. One example allows two shortcuts per item, but the permitted
  number, scope, normalization, collision rules, and disabled-item behavior
  are not decided for Billnosh.
- Enforce required variant and modifier selections and group minimum/maximum
  rules; retain item notes such as preparation preferences separately from
  order-level instructions. Assign service responsibility where approved.
- Review quantities before billing; when permitted, remove an item with a
  reason. Changes after KOT dispatch require an amendment; changes after
  invoice finalization follow the financial correction rules.
- Evaluate an authorized ad-hoc item with a custom name and price, or an
  approved price override for a catalog item. Tax classification, discount
  ceilings, reason, permissions, audit, kitchen routing, reporting, and
  inventory treatment require explicit design.
- Hold and retrieve an order or draft bill; search authorized records by order,
  bill, or table number, with filters and cancellation/reprint indicators.
  Holding, saving, printing, finalizing, and payment are distinct actions.
- Support the same approved workflow with keyboard and touch controls. The
  demonstrated application switches modes and restarts; this is not a
  Billnosh restart requirement or an approved interface design. Lock/logout,
  multiple terminals, and device-specific preferences require security and
  usability rules.

  Public product material describes assigning kitchen printers by station and
  using more than one billing terminal. Map a device to its authorized outlet,
  area, and station only under approved rules; define network loss, printer
  failure, retry, and duplicate/reprint handling before implementation.

The notes describe percentage and fixed discounts, item/category discounts,
customer-tag rules, happy hours, and free-item offers. Basic manual discounts
and coupons are already MVP targets; advanced promotions and their timing
remain open. Every applicable discount must respect the organization ceiling
and stricter permitted outlet rules; any individual limits require approval.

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

Reference example for discussion:

1. Select the table, items, priced variants and add-ons; enter any kitchen
   instructions.
2. Dispatch and print a kitchen ticket with table, timestamp, items and
   modifications. The reference reports table occupancy and order time being
   updated on printing; Billnosh's actual transition and print-failure
   behavior remain open.
3. Add subsequent items in additional ticket rounds; kitchen staff prepare
   the items. A final bill may cover multiple rounds.
4. Finalize the invoice, then accept or register payment under the approved
   payment and due-payment rules. Finalization triggers theoretical recipe
   consumption once, even if payment remains due.
5. Reconcile payment and settle the table under approved rules. Define how
   pending, failed, split, and partial payments affect table state.

The reference describes a bill-linked dynamic payment QR showing the bill
amount, customer payment, and confirmation before table settlement; unpaid
or unconfirmed payment remains unsettled in that example. Cash, card, and UPI
can appear in a unified day-end report. Provider support, exact payment
states, fallback, and handling of due or split payments require approval.

### Payment, split, and credit scenarios

**Reference evidence, 23 December 2026:** the public food-court guide
describes staff credit settled later in a canteen, not a general unlimited
customer credit policy. The user-rights guide (10 July 2026) describes
cashier discount caps, separate refund rights and restricted post-settlement
changes. The revenue-leakage guide (10 July 2026) describes partial/full
waivers, reprints and changes attributed to an operator and time. A separate
invoicing product describes linked receipts and notes; that does not establish
restaurant POS behavior. No verified default credit ceiling, waiver amount,
refund deadline or offline numbering algorithm was found in these sources.

D42 selects the reference approach for credit, refunds, discounts and
waivers. Use the [policy handoff](product-plan.md#commercial-financial-and-compliance-policies)
for the proposed controls. Questions below concern eligibility, limits,
approvals and reconciliation, not whether these workflows are product targets.

- **One bill, multiple payments:** A customer may pay parts of one bill using
  different methods. Track each amount and method, the remaining balance,
  failed or reversed payments, and the final allocation independently of
  whether the bill itself is split.
- **Split bill:** A party may request equal shares or item-, percentage-, or
  portion-based allocations. Define the resulting documents, rounding
  remainder, taxes and discounts, print/reprint behavior, corrections, and
  payment status of each share. Split documents must not duplicate
  invoice-triggered recipe consumption.
- **Cash:** Record tendered amount and change under an approved policy. The
  notes contain an inconsistent short-payment example (`150`, `1505`, and
  `5`); it cannot establish a calculation or waiver rule. Underpayments,
  outstanding dues, rounding, and authorized waivers are separate concepts;
  never silently write off a balance.
- **Customer due:** The reference describes identifying a customer by phone,
  displaying an existing due balance, and adding a new due amount. Decide
  identity matching, credit authorization, subsequent collection, balance
  corrections, privacy, and reporting before supporting this flow. A finalized
  invoice can already be unpaid; a customer-credit ledger is not assumed.
- **Complimentary:** The notes mention complimentary items or bills while
  tracking inventory. Define authorization, reason, zero-value treatment,
  tax and financial reporting with qualified review, and recipe-linked stock
  consumption at invoice finalization. Do not equate complimentary status
  with cash payment or automatically reverse stock.
- **Tips and receipts:** Evaluate recording tips separately from service
  charges and sending receipts by an approved channel or printing them.
  Define permissions, customer contact and consent, tax/accounting treatment,
  delivery failures, and reporting.

The public closing guide describes assigning amounts to payment or credit
categories before closing a transaction. This is a reference scenario, not
an approved Billnosh rule: an invoice can be finalized while unpaid under the
agreed stock trigger. Whether credit or open balances permit order, table,
till, or business-day closure remains to be decided independently.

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

The notes mention audible alerts for incoming external orders. Evaluate
audible and visual notifications, acknowledgement, accessible alternatives,
and recovery of missed alerts; the persisted order remains authoritative.

Reference online-order scenario:

1. An incoming order appears for staff to accept or reject, or to accept
   automatically when configured. Preparation time is selected where supported.
2. The notes describe a **Save & Print** option for bill plus KOT and a
   **Save & KOT** option for saving the bill and printing only the KOT.
   Whether either action finalizes a Billnosh invoice is undecided; saving
   must not be assumed to mean finalization.
3. Accepted orders appear in a live-order view. The notes list customer
   information, items, notes, prices, order ID, any provider-supplied pickup
   code, and rider details when assigned.
4. Staff mark food ready; a rider notification may follow where the provider
   supports it. Menu and status updates require verified provider contracts.

The reference describes temporary item unavailability for selected platforms
or all channels: 2, 4, 8, or 24 hours, indefinite, or a custom duration, with
scheduled reactivation or earlier manual reactivation. These durations are
examples to evaluate, not approved defaults. Confirm permissions,
cross-channel behavior, timezones, retries, and external availability support.
Reported tutorial positions: incoming orders 0:04–0:16, acceptance and
printing 0:17–0:58, live-order details 1:00–1:50, ready notification
1:37–2:02, item-off 2:12–3:00, and reactivation 3:01–3:25.

For online availability, the notes describe manually marking a store offline
with a reason and planned reopening date/time, then optionally reopening
earlier; recurring opening/closing schedules resume their normal role. A
10:00–23:00 schedule, a temporary 14:00 closure, and reopening at 16:00 are an
illustrative scenario, not a confirmed system rule. Distinguish online order
availability from physically closing an outlet. Reported tutorial positions:
offline 3:35–3:54 and reopening 3:55–4:11.

## Messaging-based ordering and communication

The reference describes an Owncart third-party ordering integration using
WhatsApp; its behavior must not be assumed to be native functionality or
available from every integration. In the example:

1. A customer orders two biryanis with add-ons through messaging; items,
   add-ons, phone number, and address are passed to the restaurant system.
2. The order is automatically accepted if configured, otherwise staff accept
   it. Accepted orders generate a kitchen ticket containing the add-ons.
3. Customer messages communicate acceptance and readiness; an unavailable
   item is blocked in the linked ordering store where supported.

The notes also describe approved message templates, personalized customer
names and offer codes, images/video, scheduled promotional messages, and
delivery/read information where available. Provider access, opt-in and
opt-out, template approval, privacy, costs, retries, status support, and data
flow remain open. A verified business badge depends on provider eligibility
and approval and is not guaranteed by connecting an API.

## Events and recovery

Illustratively, an order might be created, confirmed, sent to a kitchen,
prepared, marked ready, served or handed over, and completed. Cancellation,
rejection, partial fulfillment, or refunds can change that path. The exact
states and rules remain open. Orders, bills, tickets, and payments must remain
separate concepts.

Real-time notifications must not be the only copy of business state.
Authorize clients and design persistence, retries, reconnect, duplicate
handling, and recovery. Pilot-targeted offline workflows require explicit local
persistence, queues, conflict handling, printing, idempotency, and reconciliation
after reconnection; they are not currently available.

## POS-to-inventory flow

For recipe-linked invoice lines, record theoretical ingredient consumption
when the invoice is finalized, even if unpaid. The operation must be
idempotent: repeated finalization events, KOT dispatch, payment, receipt
printing, and reprints must not deduct stock again. Preserve the applicable
recipe version. Define the transaction/event boundary, split-bill handling,
pre-invoice preparation or cancellation, wastage, voids, refunds, and
corrections before implementation; do not assume physical stock is returned.

The intended full inventory scope includes ingredients and unit conversions,
recipes/yields, suppliers, purchasing/receiving, outlet and central-kitchen
stock, transfers, stock counts, adjustments, wastage, expiry/batches,
low-stock alerts, forecasting, costing, and reports. Reservation and
negative-stock policies remain open. See the [product plan](product-plan.md)
before specifying inventory schemas or implementation tasks.

Reference inventory and costing scenarios to define:

- Record opening and closing quantities, stock units, raw materials, packaged
  products, manual entries, and a possible spreadsheet import. Stock intake,
  purchases, counts, and approved adjustments affect recorded stock.
- A recipe links ingredient quantities to a sellable item; an illustrative
  packaged-drink count changes from 30 to 29 on sale. Compare expected stock
  with a physical count and review discrepancies, without assuming the cause.
- Manage suppliers, purchase orders, supplier invoices and settlement,
  multi-outlet transfers, and raw-to-semi-finished preparation. Combined
  settlement of multiple supplier invoices is a reference scenario to scope.
- Recipe-linked cost reporting can compare ingredient costs with selling
  prices. The notes illustrate a raw material moving from INR 20/kg to
  INR 50–60/kg; costing and profitability formulas remain unapproved.
- Supplier price/sample comparison and supply ordering through an external
  marketplace, including a reference to Hyperpure, are separate partner
  capabilities. Access, pricing, commercial
  terms, and availability must be verified; reported free/zero-commission
  terms are historical claims, not Billnosh commitments.

Reported costing tutorial positions: recipe-linked profit 59:39–59:52, base
cost and profit ratios 59:52–1:00:20, and ingredient-price impact
1:00:20–1:00:45.

## Customer profiles, segments, campaigns, and reports

The reference proposes customer profiles with contact details, locality,
preferences, visit/order/bill/spending history, communication, and feedback,
ratings, or complaints. Define consent, retention, access, duplicate
resolution, and whether external-platform feedback is accessible.

The user-proposed segmentation capability is distinct from simple fixed CRM
filters: configure comparison operators and date, spending, visit-frequency,
and location conditions, including nested AND/OR groups; preview counts;
save and refresh segments; and reuse them across messaging, SMS, email, or
future channels subject to consent and provider support. Define refresh
timing, permissions, and exact semantics before approval.

Illustrative segments include last bill above INR 2,000, no visit for 20 days
or 90 days, locality/PIN code, frequent or high-spending customers, upcoming
birthdays/anniversaries, and festival audiences. One combined example is
last bill above INR 2,000 **and** no visit in 20 days. Examples are not
approved thresholds or evidence that sensitive customer data may be used
without permission.

Proposed campaign sequence: select or create a segment, select a channel,
compose a message, optionally link an offer/coupon, schedule or send, then
review delivery, engagement, redemptions, and revenue attribution where
available. Offer creation, eligibility, provider publishing, application,
and redemption must remain distinct. Consent, channel capability, cost,
privacy, and attribution rules are open.

The notes list sales, revenue, discount, cash/card/UPI, inventory discrepancy,
food costing/profitability, customer, campaign, staff, day-end, multi-outlet,
table-turnaround, and revenue-leakage reports. The source mentions
approximately 65–90+ reports as a historical demonstration claim, not a
Billnosh report-count requirement. Define every report's formula, permitted
scope, data quality, and export behavior.

Additional notes describe customer phone, email, tax identifier, tags,
favorites, birthday, anniversary, visit history, and guest-cover counts.
These are candidate fields, not mandatory collection; specify purpose,
optionality, consent where required, access, duplicate handling, and
retention. A cover-size report needs defined counting and aggregation rules.

The demonstrated owner view mentions individual and combined outlet views,
channel and payment totals, taxes, discounts, active tables, last sync time,
graphs, spreadsheet exports, and scheduled email reports. It does not fully
demonstrate the owner dashboard. Define access, data freshness, source
coverage, metrics, export safety, scheduling, and delivery failures. Treat
complimentary, waived, cancelled, and waste amounts as reviewable operational
metrics, not automatic evidence of fraud or theft.

Reported tutorial positions: segmentation/inactivity 1:02:46–1:03:40,
spending/inactivity 1:03:49–1:04:38, INR 2,000 examples 1:02:58–1:03:40
and 1:04:22–1:04:38, messaging/media 1:04:45–1:05:34, and inactivity/locality
1:05:37–1:05:56.

## Onboarding and support reference

The notes mention catalog setup, merchant training, inventory guidance,
onboarding assistance, and support. Decide whether and how Billnosh will
provide each service. A historical demonstration quoted INR 10,000 plus GST
for a first year; its date and current validity are unverified, and it is not
Billnosh pricing or a commercial commitment.

The additional notes mention multiple terminals, language profiles, merchant
training, menu assistance, extensive printer support, continuous support, and
a limited offline period. These are historical or unverified reference
claims, not Billnosh commitments. Define actual support hours, device
compatibility, onboarding responsibilities, and offline scope separately;
Billnosh is not currently offline-capable.

## Expenses, cash handling, and purchases

The notes describe a restaurant expense entry with business date, expense
category/item, amount, optional quantity and unit, person, and cash or bank
payment mode, followed by edits and a clear-screen action. Evaluate whether
expense capture belongs in the pilot or a later stage. Define permissions,
supporting evidence, correction/void history, drawer effects, and reporting;
clearing a form or view must not silently delete saved financial history.

Cash-register examples include opening cash, top-ups, withdrawals, expenses,
delivery-related cash/change, due collections, and closing counts. Define
which are supported, their attribution and approvals, and how they reconcile
with payments, purchases, and bank records without double counting.

A separate purchase example records supplier, invoice date, tax identifier,
tax components, item, quantity, and unit, then searches entries by date
range. The example's tax rates and fixed unit are not Billnosh defaults.
Purchases, goods received, expense entries, supplier invoices, and supplier
payments are distinct concepts: decide their links, units/conversions, stock
effects, corrections, and financial reconciliation before implementation.
Obtain qualified tax/accounting review.

### Business-day closing and reconciliation

The public guide suggests an operational sequence to evaluate, not an
approved state machine:

1. Establish the outlet's business-day boundary and who may close it; decide
   where new transactions go while closing and how open orders or dues are
   handled.
2. Count the drawer and compare its physical cash with the expected balance:
   opening float, cash received and approved additions, less change, payouts
   and withdrawals. Account for cash refunds and corrections exactly once.
3. Compare recorded card and UPI payments with available terminal/provider
   evidence. Separately reconcile bank receipts and external order payouts,
   which can arrive later and may include fees or refunds.
4. Review discounts, cancellations, complimentary amounts, corrections,
   expenses, outstanding balances, and any variance. Record the reason or an
   unresolved status and obtain required approval before closing.
5. Define how a closed period is reopened or corrected without silently
   rewriting financial history. The sequence, tolerances, ownership, and
   treatment of unresolved variances require approval and qualified review.

Do not treat a delayed provider payout as a failed payment, infer wrongdoing
from a mismatch, or automatically waive an outstanding balance. Attendance
and employee shift management remain outside the current employee scope;
any future till handover is a separate operational decision.

## Imports and historical invoices

Under D39, consider outlet, employee and menu CSV imports at the last stage,
not in their original module stages. Inclusion and timing remain open.
Upload, mapping, preview, validation, confirmation, and row-level
feedback are proposed; permission, duplicate, update, and partial-failure rules
still need approval. Employee imports must not bypass secure onboarding.

If approved at that review, historical invoices are read-only history
included in reports, subject to verified exports and approved reconciliation.
They must not issue invoices, create payments, or deduct stock. Their exact
source mapping, reporting treatment, cutoff, and handling of missing data and
duplicates remain open. See the [product plan](product-plan.md).

Public migration guidance recommends identifying available records before
the old account is closed. Evaluate authorized exports for itemized invoices,
day/item sales, tax reports, menus/prices/variants, customers and consent
where permitted, stock/recipes, and staff assignments. Verify access, formats,
completeness, retention, and whether each record can actually be imported;
do not assume sales-history exports or all fields exist.

Plan outlet/source mapping, secure backups, source cutoffs, discrepancy review,
and an approved cutover and recovery procedure. If comparing both systems,
use a non-issuing shadow process where feasible and designate one live system
for each transaction. Never issue or charge twice, create duplicate kitchen
tickets, deduct stock twice, or double-count sales. Reconcile counts and
totals before relying on imported history; qualified professionals must
confirm applicable retention and tax obligations.
