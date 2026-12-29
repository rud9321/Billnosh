# Billnosh: competitive analysis and initial direction

**Phase 1, 23 December 2026.** Initial public research, not authorization to
develop. The [comparison matrix](FEATURE_COMPARISON_MATRIX.md#source-key)
provides dated URLs for the source keys below. Existing
[restaurant workflow notes](../workflows/restaurant-operations.md) are
additional discovery inputs, not independent confirmation.

## What the evidence suggests

| Segment and evidence                              | Finding                                                                                                                                                                           | Consequence for Billnosh                                                                                                                                  |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Counter service, cafes and table service (GF, SP) | Quick billing, table assignment, kitchen tickets, recipes and mobile operation appear together. GF describes offline billing and KOTs; SP lists browser, Android and iOS clients. | Use one order history with different entry paths. Check printer and offline behavior on each device rather than assuming browser parity.                  |
| Multi-location operators (RW, LS, OR)             | RW connects commissary, central menus and brand reporting. LS highlights floor layouts, hotel integrations and partner APIs. OR links payments, kitchen, loyalty and kiosks.      | Preserve outlet overrides and trace menu versions. Treat brands, franchise rights and hotel accounting as separate questions, not synonyms for an outlet. |
| Delivery-heavy kitchens (UP, SP, RW)              | Integrators offer a common order view and central publishing. UP names Swiggy and Zomato and offers a partner route.                                                              | Compare direct connections with middleware on supported actions, fees, outage ownership and exit rights. Neither route proves Billnosh has access.        |
| Check and payment workflows (SQ, TO)              | SQ distinguishes splitting items or seats from dividing payment. TO documents price retrieval before submission and limited changes to existing payments.                         | Keep orders, kitchen tickets, invoices and payment attempts distinct. Record adjustments rather than rewriting settled history.                           |
| Cost control (MM, GF, RW)                         | Specialist purchasing, recipe costing and suggested quantities complement stock counts, production and waste tracking.                                                            | Show the path from supplier receipt to recipe version to invoiced quantity. Show counted stock separately from expected stock.                            |

**Confidence:** High for what the cited technical documents specify, moderate
for advertised capabilities, unknown for performance and plan availability in
a particular outlet. No independent device trials, merchant interviews,
commercial agreements or live integrations were verified.

**Customer-reported signal, low confidence:** A search excerpt from the
[G2 restaurant POS category](https://www.g2.com/categories/restaurant-pos)
on 23 December 2026 summarized hardware compatibility, training, migration and
downtime concerns. Direct access was blocked. Treat these as interview topics,
not prevalence estimates or findings against a specific vendor.

## Market and pricing implications

- **India first (D6):** Prioritize quick counter billing, table
  service, KOT routing, ingredient control and delivery reconciliation (GF,
  SP, UP). Validate regional receipt scripts, UPI confirmation, applicable
  GST and numbering rules locally. Product pages are not tax guidance.
- **International expansion:** Investigate seat-based service, gratuities,
  house accounts, hotel posting and fiscal requirements per market (SQ, LS).
  Do not turn a US checkout convention into a global default.
- **Commercial model:** SQ's US page lists Free, Plus and Premium at USD 0,
  49 and 149 per location per month, with separate processing and device
  charges. LS invites quotes; UP directs partners to sales. These are not
  Indian price benchmarks. Compare total cost per outlet including hardware,
  installation, kitchen displays, support, processing and connector fees.
  Recommend evaluating a per-outlet base with transparent optional charges;
  pricing, limits and suspension policy remain business decisions.

## Recommended first working journey

Start with one outlet's counter sale and one table served in multiple rounds.
This is an internal milestone, **not a reduction of the agreed pilot**.
The opportunity to validate is whether staff can recover interrupted work
without guessing what was saved, printed, charged or deducted.

| Moment and actor                  | Proposed behavior and acceptance outcome                                                                                                                                           | Dependency                                         |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Opening: manager                  | Confirm outlet, assigned terminal, menu version, opening cash and station readiness. Show unresolved work from the previous day.                                                   | Access, business day, printer mapping              |
| Rush: cashier and waiter          | Keep counter entry short; preserve table rounds. If two staff change the same order, show the conflict rather than losing a line.                                                  | Order ownership, revisions, price snapshots        |
| Dispatch: kitchen lead            | Route items by station. Distinguish a failed print from unknown delivery; allow an attributed reprint without creating another ticket.                                             | Ticket identity, acknowledgements, recovery        |
| Checkout: cashier                 | Separate split invoices from multiple tenders. A lost provider response remains pending until reconciled, never an instruction to charge again.                                    | Numbering, provider lookup, approval rules         |
| Outage: cashier and stock manager | Continue approved offline core work. Preserve each finalized invoice and recipe version; reconnect without duplicate sales or consumption. Mark unsynchronized quantities visibly. | Local permissions, durable records, reconciliation |
| Closing: manager and accountant   | Explain differences between counted cash, recorded tenders, unpaid invoices, pending sync and provider payouts. Identify who owns each unresolved difference.                      | Close/reopen policy, audit and reports             |

The [agreed decisions](../architecture/decisions.md) take precedence. D38
requires theoretical consumption once at invoice finalization even if unpaid,
not on dispatch, payment or reprint. D39 retains all discussed venue types,
channels, full inventory, printing, phone cashier and offline core coverage.
D40 requires early dependency review and privileged-access safeguards.

## Priority and follow-up

| Priority proposal        | Reason and next evidence                                                                                                                                                                |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Essential foundation     | Resolve tenant boundaries, access, money, device identity, numbering, retries and audit before irreversible financial work.                                                             |
| MVP and broad pilot      | Establish the journey above, then meet the full D39 scope. Verify provider agreements and printer combinations early; an unavailable channel is an explicit blocker.                    |
| First commercial release | Validate onboarding cost, support ownership, recovery, subscription terms and willingness to pay with operators.                                                                        |
| Advanced                 | Evaluate loyalty, campaigns, waitlists and kiosks against repeat visits, queue times and staff workload. Placement remains open.                                                        |
| Enterprise               | Evaluate brand delegation, franchise separation, warehouses and consolidated purchasing without postponing agreed central-kitchen work.                                                 |
| Future opportunities     | Compare forecast and waste recommendations against simple baselines using actual variance and manager acceptance. Do not automate purchases or adjustments on an unverified suggestion. |

**Next phase: product discovery, not implementation.** Compare opening,
peak service and closing with operators from counter, table, delivery and
production-led venues. Include captains, chefs, procurement, finance,
customers and delivery partners as well as owners. Capture where staff
switch devices, repeat entry or need approval. Record actual volumes,
outage duration, printer models, handoff time and reconciliation discrepancies
before setting thresholds. Seek current merchant terms and official technical
documentation for each integration. Revisit sources when specifying a module.

For each finding, update the [pending checklist](../../PENDING_REQUIREMENTS.md)
with the affected workflow, actor, rule, exception, source/date, confidence,
data and reporting needs, dependencies, acceptance outcome and unresolved
business impact. Record approved changes in the decision register. The
[development plan](../workflows/product-plan.md#proposed-detailed-development-plan)
remains a proposal; this research changes neither stage order nor approval.
