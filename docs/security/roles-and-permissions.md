# Billnosh roles and permissions

[Security guide](README.md) | [Product plan](../workflows/product-plan.md) |
[Decision register](../architecture/decisions.md) |
[Roadmap](../workflows/roadmap.md)

## Status

The scope and high-level inheritance rules below are agreed; the complete
permission catalogue and default grants are **not** finalized. This guide is a
planning contract, not an authorization implementation or database schema.
The backend must be authoritative when access control is built.

## Principals and scopes

- A user identity is global and may have memberships in multiple organizations.
- An organization is the tenant and owns one or more outlets.
- A user may receive multiple roles at organization scope and multiple roles
  for each outlet to which they are assigned.
- The employee switches only among outlets to which they have assignments.
  Selecting an outlet in the UI does not grant access.
- A platform superadmin is a separate platform-level role. The agreed target
  gives this role persistent cross-organization read/write access; all
  cross-tenant access and changes must be audited.

## Agreed authorization rules

1. Role permissions combine additively: a user receives the union of grants
   from assigned roles at the applicable scope.
2. Organization policy restrictions always take precedence. Outlet rules can
   narrow access, but cannot bypass a mandatory organization restriction.
3. Authorization is checked on every backend request and applies to reads,
   writes, reports, exports, jobs, real-time subscriptions, and integrations.
4. Sensitive actions are attributable to an individual account. Do not use
   shared cashier, kitchen, or organization accounts.
5. Revoking a membership, outlet assignment, or role must take effect across
   API, WebSocket, worker, and integration access.
6. Until private-menu access rules are approved, another organization cannot
   read or copy a private menu.

## Organization provisioning and employee lifecycle

A platform superadmin or authorized platform admin provisions the organization
and its initial owner. The selected bootstrap is temporary credentials; the
owner must replace them at first sign-in. Credentials should be random,
single-use, short-lived, and delivered securely. Authentication details,
expiry, MFA, recovery, and re-issue flows must be approved before
implementation.

The organization owner completes setup and creates/manages employees, outlet
assignments, roles, and permissions. Planned employee scope is POS identities,
invitation, activation/deactivation, and offboarding. Attendance, shifts, leave,
and payroll are not included in the current employee-management scope.

## Role families to evaluate

These are role templates for requirements workshops only; their grants are not
approved. Organizations may create custom roles after the permission model is
approved.

| Scope        | Candidate role family       | Typical responsibility to evaluate                                                                       |
| ------------ | --------------------------- | -------------------------------------------------------------------------------------------------------- |
| Platform     | Superadmin / platform admin | Provision organizations and platform settings; persistent cross-tenant access is audited.                |
| Organization | Owner                       | Organization settings, outlets, employees, roles, tax/policy decisions, and business-wide reports.       |
| Organization | Administrator               | Delegated organization operations; exact limits set by owner policy.                                     |
| Organization | Finance/accountant          | Approved financial documents, reconciliation, and reports.                                               |
| Outlet       | Outlet manager              | Outlet operations, staff supervision, permitted approvals, and outlet reports.                           |
| Outlet       | Cashier/biller              | POS orders, permitted bills, and payment acceptance.                                                     |
| Outlet       | Waiter/captain              | Assigned tables/orders and KOT submission; billing actions only if granted.                              |
| Outlet       | Kitchen manager/staff       | Assigned stations, tickets, and preparation-state changes.                                               |
| Outlet       | Inventory/purchasing        | Planned receiving, stock, purchase, and transfer operations; full discussed inventory is a pilot target. |

Candidate roles should be least-privilege defaults. A title never grants
permission by itself; the effective grants come from assignments and policy.

## Permission areas to design

Use explicit capabilities rather than broad flags such as `is_manager`. The
exact names are not an API or schema contract, but workshops should cover:

- organization provisioning, profile/settings, outlet lifecycle, and
  subscription administration;
- employee invitation, activation, offboarding, assignment, and role changes;
- menu creation, outlet assignment, public-template sharing/import, price and
  availability changes, and channel publishing;
- tax template selection, organization tax configuration, and explicitly
  enabled outlet overrides;
- discount/coupon creation, application ceilings, approval, and reporting;
- order/table changes, KOT submission/amendment, invoice issue/correction/void,
  payment/refund, and reprint;
- inventory receiving, adjustment, wastage, transfer, purchasing, and reports;
- outlet, employee, menu, and historical-invoice imports, including preview
  and confirmation, with scoped access and auditable actions;
- financial, employee, inventory, and platform reports and exports.

For high-risk actions, decide whether to require a second approver, reason,
step-up authentication, or alerting. Candidate high-risk actions include
settled-invoice correction, refund, large discount, tax configuration,
permission elevation, stock adjustment, bulk deletion, and superadmin tenant
changes.

## Menu, tax, document, and discount policy boundaries

- Distinguish platform superadmin pricing and compliance-field management
  (D41/D43) from organization tax choices and outlet menu pricing. Audit
  changes; do not infer platform grants from an organization role.
- For D42 specify separate authority for credit, later collection, refund,
  discount and waiver actions. A cashier title alone confers none of them.

- Organization menus can be assigned to all or selected outlets. Inherited
  items receive organization updates; local outlet items and explicit overrides
  are preserved.
- An organization can mark a menu shareable/public. Another organization can
  import it as an independent copy. Public template sharing is separate from
  customer-facing publication.
- Private-menu permissions and any override/consent workflow are still open;
  default deny.
- Organization tax settings are inherited. An owner may explicitly enable
  outlet-specific overrides; changes are audited.
- Organization invoice/KOT templates and settings can apply to selected or all
  outlets. Finalized invoices use correction/void records; dispatched KOT
  changes use amendments.
- The organization discount maximum is a hard ceiling. Outlet rules may be
  stricter, never more permissive. Organization coupons can target all or
  selected outlets; coupon channel scope and stacking are open.

## Authorization review

Before any permission-sensitive module is accepted, review evidence for multi-business users,
multiple roles, additive grants, organization-policy denial, unassigned outlet
access, role revocation, source/target isolation during menu copy, private-menu
default denial, reports/exports, worker jobs, WebSockets, and platform
superadmin audit coverage. See the [testing strategy](../workflows/testing.md).
