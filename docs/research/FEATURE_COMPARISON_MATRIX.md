# Billnosh: restaurant software comparison

Phase 1 desk research, 23 December 2026. Read alongside the
[competitive analysis](COMPETITIVE_ANALYSIS.md). This compares **evidence in
the cited pages**, not complete products or subscription entitlements.
Each column key maps to its source below. A dash means not established in
this review, **not** that a product lacks a feature. No hands-on verification.

| Capability              | RW               | GF                 | SP             | UP              | SQ                   | TO               | LS             | OR              | MM                |
| ----------------------- | ---------------- | ------------------ | -------------- | --------------- | -------------------- | ---------------- | -------------- | --------------- | ----------------- |
| POS                     | Handheld         | Mobile             | Web/mobile     | POS connector   | Restaurant           | -                | Restaurant     | Simphony        | -                 |
| Billing and payments    | Checkout         | Billing            | Payments       | -               | Split checks         | Check payments   | Payments       | Payments        | Supplier invoices |
| Tables                  | Tables           | Floor pricing      | Tables         | -               | Seats                | -                | Floor plans    | -               | -                 |
| Order management        | Counter/table    | KOT                | Online relay   | Shared inbox    | Source filters       | Create/update    | Tableside      | Orders          | Purchasing        |
| Menu management         | Central sync     | Modifiers          | -              | Channel updates | Items/menus          | -                | Menus          | Updates         | -                 |
| Inventory               | Ingredients      | Counts/waste       | Stock          | -               | Tracking             | -                | Ingredients    | Inventory       | Stock             |
| Procurement             | Supply chain     | -                  | -              | -               | -                    | -                | -              | -               | Purchasing        |
| Recipes and costing     | Ingredient costs | BOM/costs          | Recipes        | -               | -                    | -                | -              | -               | Recipe costing    |
| Kitchen                 | Routing/KDS      | KOT/KDS            | Print/display  | -               | Routing/timers       | -                | KDS            | Kitchen         | -                 |
| CRM and guest data      | -                | CRM                | Feedback       | -               | House accounts       | Order data       | Guest behavior | Engagement      | -                 |
| Loyalty                 | -                | -                  | Loyalty        | -               | Kiosk integration    | -                | -              | CrowdTwist      | -                 |
| Online ordering         | QR/web/app       | Contactless        | Portal relay   | Delivery        | Branded page         | Delivery updates | QR/web         | -               | -                 |
| Delivery aggregators    | Middleware       | Aggregators        | Named channels | Named channels  | Partner orders       | -                | Consolidation  | -               | -                 |
| Multi-outlet            | Menu sync        | -                  | Outlets        | -               | Per-site plans       | -                | Locations      | Brand scale     | -                 |
| Franchise management    | -                | -                  | Advertised     | -               | -                    | -                | -              | -               | -                 |
| Reporting               | Enterprise       | -                  | Sales          | -               | Day close            | -                | -              | Reports         | Profitability     |
| Analytics               | Brand/region     | -                  | Analytics      | -               | KDS metrics          | -                | Benchmarks     | -               | Cost trends       |
| Staff operations        | -                | Steward assignment | Captain app    | -               | -                    | -                | Performance    | -               | -                 |
| Accounting integrations | -                | -                  | -              | -               | -                    | -                | Bookkeeping    | -               | -                 |
| Offline capabilities    | Continuity claim | Billing/KOT        | -              | -               | -                    | -                | -              | -               | -                 |
| Subscriptions           | -                | -                  | -              | -               | Plans; recurring API | -                | -              | -               | -                 |
| APIs                    | -                | -                  | -              | Partner route   | Subscriptions        | Orders           | Partner API    | API framework   | -                 |
| Enterprise operations   | Commissary       | Production         | Franchise      | Channel hub     | Custom pricing       | -                | Hotel PMS      | Kiosks/partners | Group costs       |

## Source key

All links reviewed 23 December 2026. **Product** means vendor-described;
**technical** means documented interface behavior, not granted access.
Cells name the narrow evidence: staff assignment is not payroll, supplier
invoices are not guest bills, and a portal relay is not a direct storefront.

- RW: [Restroworks platform](https://www.restroworks.com/) (product).
- GF: [Gofrugal restaurant POS](https://www.gofrugal.com/restaurant/restaurant-pos-software/) (product).
- SP: [SlickPOS](https://slickpos.com/) (product; reconfirm named integrations).
- UP: [UrbanPiper](https://www.urbanpiper.com/) (product and partner route).
- SQ: [Square US restaurant plans](https://squareup.com/us/en/point-of-sale/restaurants/pricing)
  (product/pricing) and [Subscriptions API](https://developer.squareup.com/docs/subscriptions-api/overview)
  (technical; seller-to-customer subscriptions, not SaaS tenant management).
- TO: [Toast Orders API](https://doc.toasttab.com/openapi/orders/overview/)
  (technical only; pricing page inaccessible, no plan conclusions).
- LS: [Lightspeed Restaurant](https://www.lightspeedhq.com/pos/restaurant/) (product).
- OR: [Oracle Simphony](https://www.oracle.com/food-beverage/restaurant-pos-systems/) (product).
- MM: [MarketMan](https://www.marketman.com/) (specialist product).

Do not score products by populated cells: coverage varies from one API to an
entire product suite. Confirm region, plan, hardware, version, partner terms
and actual behavior before relying on a capability.
