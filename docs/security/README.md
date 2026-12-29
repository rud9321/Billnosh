# Billnosh security and tenant isolation

[Documentation home](../README.md) | [Database](../database/README.md) |
[API](../api/README.md) | [Decisions](../architecture/decisions.md)
| [Roles and permissions](roles-and-permissions.md) |
[Product plan](../workflows/product-plan.md)

## Current state

No authentication, authorization, tenant isolation, audit logging, or
production hardening exists. Do not deploy this scaffold or load real data.
Local Compose binds every port to `127.0.0.1`; Valkey has no password and the
placeholder passwords in `.env.example` must be replaced. See also the root
[SECURITY.md](../../SECURITY.md).

## Access model

- **Tenant = business.** Outlets belong to a business.
- **Users are global**; a user can be a member of several businesses (D2),
  with multiple roles at business and assigned-outlet scopes.
- Role grants combine additively, but organization policy restrictions always
  win. Outlet membership never implies access to another outlet.
- The API derives the actor from the session, resolves the requested business
  and outlet, verifies membership and permission, and only then runs the use
  case. This applies to reads, writes, reports, exports, jobs, WebSocket
  subscriptions, and integrations.
- A client-selected outlet or supplied ID is untrusted. Access to one outlet
  or business never implies another.
- Platform superadmin access is a separate, persistent, cross-tenant
  read/write role (D23). All access and changes must be attributable and
  audited. MFA is required; enrollment and recovery need design. This is not
  an organization/outlet role and is not time-limited.
- An authorized platform admin provisions the organization and initial owner.
  The selected bootstrap is temporary credentials that the owner must replace
  at first sign-in. Credentials must be random, single-use, short-lived, and
  securely delivered; never create a shared organization login. Expiry,
  delivery, recovery, MFA, and re-issue flows remain to be designed.
- An organization's shareable menu may be copied as an independent menu by
  another organization. A private menu is not accessible cross-tenant until
  its permission rules are approved; default deny. Customer-facing menu
  publication is a separate setting from organization-to-organization sharing.
- Organization tax, invoice/KOT, discount, and coupon policies must be
  enforced server-side. An outlet cannot exceed an organization discount
  ceiling. Outlet tax overrides require explicit organization-owner enablement.

Defense in depth: tenant-scoped queries, composite foreign keys, and
(proposed) PostgreSQL row-level security set per transaction by `billnosh-db`.
See [roles and permissions](roles-and-permissions.md) for role-scope rules
and the permission areas that still need approval.

## Authentication (D10, D22)

Billnosh uses Rust-owned server sessions, not Better Auth or a browser-held
JWT as the primary sign-in mechanism. This is the planned design, not a
working login. A01 owns sign-in and session lifecycle, A04 enforces
superadmin MFA (D40), A05 delivers recovery messages, A06 handles mandatory
owner credential replacement and E01-E04 enforce scoped authorization.
Offline device access (L01) needs a separate expiry, lock and reconciliation
policy; an online cookie alone is not offline authorization.

| Element   | Decision                                                                                                                                                                     |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Owner     | Rust (`billnosh-auth`); no TypeScript auth framework.                                                                                                                        |
| Passwords | Argon2id (`argon2` crate).                                                                                                                                                   |
| Sessions  | Opaque random token; only its hash is stored in PostgreSQL; optional Valkey cache.                                                                                           |
| Transport | HttpOnly, Secure, SameSite cookie on the single origin (D9).                                                                                                                 |
| Open      | Session lifetime and rotation, MFA enrollment/recovery and scope beyond superadmins, temporary credential delivery/expiry, CSRF token strategy, brute-force and rate limits. |

## High-risk areas

- **Money:** Rust validates totals, taxes, discounts, and payment state;
  transactions, idempotency keys, and audit history are mandatory.
- **Issued documents:** Do not silently overwrite finalized invoices or
  dispatched KOTs. Use correction/void records for invoices and amendments for
  dispatched KOT changes. Attribute sensitive actions to the individual user.
- **Inventory:** Recipe consumption is recorded once on invoice finalization,
  even when unpaid. KOT dispatch, payment and reprints do not trigger another
  deduction. Explicit stock corrections and wastage rules remain to be agreed.
- **Menu sharing:** Public/shareable means the owner opted into organization
  template copying. It does not expose private organization data or grant
  access to the source organization. Imports are independent copies.
- **Channel integrations:** Keep provider credentials and identifiers
  isolated; validate signatures/replays and enforce tenant/outlet scope for
  menu sync, incoming orders, jobs, and webhooks.
- **QR ordering:** tokens bind to one outlet and table; define expiry,
  rotation, abuse limits, and table-transfer behavior.
- **Real-time:** authenticate WebSocket subscriptions and drop them when
  access is revoked; never leak another outlet's events.
- **Webhooks:** verify signatures, reject replays, store provider credentials
  encrypted.
- **Data:** minimize personal data; never log secrets, card data, or session
  tokens. Retention and privacy rules are to be defined.

## Supply chain

- `cargo deny check` enforces Rust license and advisory policy (`deny.toml`).
- JavaScript dependencies need license review before adoption; avoid
  AGPL/GPL without approval (Billnosh is proprietary).
- Toolchains and dependency versions are pinned; lockfiles are committed.

## Before production

TLS, least-privilege service accounts, secret management and rotation,
Valkey authentication, MFA for privileged accounts, dependency updates,
tested encrypted backups, monitoring and alerting, protected audit logs,
incident response, and qualified review of Indian/GST and privacy obligations.
Define platform-superadmin reason capture and alerting before production. See
[testing](../workflows/testing.md) for isolation and financial assurance
expectations. New cases and files remain deferred; report coverage gaps.
