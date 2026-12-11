# Billnosh security and tenant isolation

[Documentation home](../README.md) | [Database](../database/README.md) |
[API](../api/README.md) | [Decisions](../architecture/decisions.md)

## Current state

No authentication, authorization, tenant isolation, audit logging, or
production hardening exists. Do not deploy this scaffold or load real data.
Local Compose binds every port to `127.0.0.1`; Valkey has no password and the
placeholder passwords in `.env.example` must be replaced. See also the root
[SECURITY.md](../../SECURITY.md).

## Access model

- **Tenant = business.** Outlets belong to a business.
- **Users are global**; a user can be a member of several businesses (D2),
  with roles per business and per outlet.
- The API derives the actor from the session, resolves the requested business
  and outlet, verifies membership and permission, and only then runs the use
  case. This applies to reads, writes, reports, exports, jobs, WebSocket
  subscriptions, and integrations.
- A client-selected outlet or supplied ID is untrusted. Access to one outlet
  or business never implies another.
- Platform administrators do not get automatic access to tenant data; any
  support access must be explicit, time-bound, and audited (to be designed).

Defense in depth: tenant-scoped queries, composite foreign keys, and
(proposed) PostgreSQL row-level security set per transaction by `billnosh-db`.

## Authentication (D10)

| Element   | Decision                                                                                        |
| --------- | ----------------------------------------------------------------------------------------------- |
| Owner     | Rust (`billnosh-auth`); no TypeScript auth framework.                                           |
| Passwords | Argon2id (`argon2` crate).                                                                      |
| Sessions  | Opaque random token; only its hash is stored in PostgreSQL; optional Valkey cache.              |
| Transport | HttpOnly, Secure, SameSite cookie on the single origin (D9).                                    |
| Open      | Session lifetime and rotation, MFA, recovery, CSRF token strategy, brute-force and rate limits. |

## High-risk areas

- **Money:** Rust validates totals, taxes, discounts, and payment state;
  transactions, idempotency keys, and audit history are mandatory.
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
Valkey authentication, dependency updates, tested encrypted backups,
monitoring and alerting, protected audit logs, incident response, and legal
review of Indian/GST and privacy obligations. See
[testing](../workflows/testing.md) for required isolation and financial tests.
