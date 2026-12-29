# Billnosh restaurant capability baseline

[Documentation home](../README.md) | [Product plan](product-plan.md) |
[Roadmap](roadmap.md)

## Purpose and status

This is a planning checklist for restaurant operations, not a feature
inventory of implemented software or a complete requirements specification.
All business capabilities below are unimplemented and are product targets
for implementation, including the items listed as outstanding. Their detailed
workflows, sequencing, and acceptance criteria require approval. Inclusion is
not authorization to begin a module or a promise to include it in the MVP.

## Planned capabilities and outstanding detail

| Area                      | Planned direction and stage                                                                                                                                                                         | Outstanding detail                                                                                                                      |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Organization and access   | Multi-outlet tenants, organization policies, employee assignments and multiple roles; Stages 1–2.                                                                                                   | Permission catalogue, high-risk approvals, superadmin safeguards, employee onboarding and CSV import rules.                             |
| Menus and catalog         | Typed items, variants, add-ons, prices, availability, shortcodes, outlet inheritance and local overrides; Stage 3.                                                                                  | Area-specific menus, bulk updates, menu-push tracking and failure recovery; CSV field mapping and item-matching behavior.               |
| Floors and tables         | Floors, tables, layout and table QR; Stage 4.                                                                                                                                                       | Transfer/merge behavior, concurrent use and seat-level QR scope.                                                                        |
| POS, billing and payments | Fast desktop/tablet POS, discounts, coupons, bills, receipts, payments and corrections; Stage 5.                                                                                                    | Split bills, table merging, multi-terminal conflicts, cash closing, payment reconciliation and receipt/printer recovery.                |
| Kitchen                   | Stations, KOT routing, printing, preparation status, KDS and amendments; Stage 6.                                                                                                                   | Detailed state transitions, failed printing, rerouting and recovery.                                                                    |
| QR, takeaway and delivery | Customer ordering and takeaway; Stage 7. External provider adapters and reconciliation; Stage 8.                                                                                                    | Provider-specific access, auto-acceptance, timeouts, retries, status mapping and failure handling.                                      |
| Reports and history       | Permission-scoped sales, tax, employee, payment, channel and inventory reports. If migrated, historical invoices are read-only and included in reports; migration timing and inclusion remain open. | Report catalogue, business-day closing, source/outlet mapping, report inclusion and migrated-sales reconciliation.                      |
| Offline and devices       | Pilot targets desktop, terminals, tablets and full phone POS; core menus, orders, KOTs, invoices, cash and printing must work offline.                                                              | Supported devices, offline inventory behavior, synchronization, conflicts, printer support and device recovery.                         |
| Inventory and purchasing  | Recipe consumption at invoice finalization, even if unpaid; suppliers, purchasing, receiving, transfers, central kitchen, stock counts, waste, expiry and costing; Stage 11.                        | Multi-stage recipes and yields, stock closing, negative-stock rules, cancellation/correction handling, adjustments and costing methods. |
| Broader invoicing         | Sales and purchase documents, notes, balances and reconciliation in a separate later phase; Stage 13.                                                                                               | Accounting and statutory boundaries and qualified professional review.                                                                  |

## Additional implementation targets

Customer loyalty, campaigns, feedback, reservations, token management,
self-service kiosks, a customer ordering website, supplier-price comparison,
invoice extraction, and AI-assisted features are also product targets.
Define each feature's exact behavior, permissions, privacy, provider
dependencies, delivery stage, and acceptance criteria before implementation.
No specific AI model, external service, or automation behavior is selected.
Attendance, shifts, leave, and payroll remain outside the current employee
scope.

## Import and matching boundary

CSV import for outlets, employees, and menus and read-only historical invoice
migration are planned. Source exports, mapping, security, duplicate
handling, reconciliation, and report behavior need approval. Item-matching
suggestions must not silently merge similarly named items;
usage metering or credits from example payloads are not product requirements.
See the [product plan](product-plan.md) for the agreed direction and open
decisions.
