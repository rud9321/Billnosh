# Billnosh API and real-time guide

[Documentation home](../README.md) | [Backend](../backend/README.md) |
[Frontend](../frontend/README.md) | [Security](../security/README.md)
| [Product plan](../workflows/product-plan.md)

## Current state

`apps/api` serves two public, read-only health endpoints (F04):

- `GET /api/v1/health/live`: `200 {"status":"ok"}` while the process runs.
- `GET /api/v1/health/ready`: `200` when PostgreSQL answers, otherwise `503`
  within 3 seconds. Body: `{"status":"ok","checks":{"database":"ok"}}`, with
  `unavailable` in place of `ok` on failure.

Errors use `{"error":{"code":"not_found","message":"Resource not found"}}`;
the request ID is in the `x-request-id` header. Routes are annotated with
Utoipa and `billnosh_api::openapi::document()` builds the document in memory.
No WebSocket, exported OpenAPI file, or generated client exists yet. `packages/api-client` is an empty
directory. `pnpm generate:api` works but exits with an explanatory error until
`packages/api-client/openapi.json` exists.

## Same-origin routing (D9)

In every environment the browser sees one origin:

| Path       | Served by             |
| ---------- | --------------------- |
| `/api/*`   | Rust API (REST)       |
| `/ws`      | Rust API (WebSockets) |
| everything | Next.js               |

Production uses Caddy. In local development a Next.js rewrite forwards
`/api/*` to `BILLNOSH_API_ORIGIN` (default `http://127.0.0.1:8080`). `/ws`
routing is added with the first WebSocket. The frontend therefore calls relative URLs such as
`/api/v1/...` and never needs CORS or cross-site cookies.

## Contract pipeline (D11)

```text
Rust handlers + utoipa / utoipa-axum annotations
  -> export step writes packages/api-client/openapi.json   (no running server)
  -> pnpm generate:api  (openapi-typescript)
  -> packages/api-client/src/schema.d.ts
  -> typed client (openapi-fetch) used by apps/web, later desktop/mobile
```

- F04 supplies the first annotated route. F05 adds a standalone exporter
  in `apps/api` that serializes the Utoipa `OpenApi` document without a
  listener, and packages the typed client in `packages/api-client` with
  `openapi-fetch` subject to dependency review.
- CI will regenerate both files and fail if the committed copies differ.
- Frontend Zod schemas are for form UX only; Rust always validates.

## Endpoint checklist

Before adding an endpoint, agree: purpose, actor, business/outlet scope,
request/response, validation, authorization, errors, transaction and
idempotency needs, audit entries, compatibility, and permitted verification.

## Planned product contract boundaries

These are planning constraints, not endpoint specifications:

- Every organization/outlet menu, employee, tax setting, coupon, bill, and
  inventory operation is authorized against server-resolved scope.
- Planned data imports must enforce the same tenant/outlet scope and permissions.
  Historical invoice migration preserves source records for read-only reports,
  without issuing new invoices, creating payments, or deducting stock.
- An organization can assign its menus to selected outlets. Imported
  shareable menus are independent copies. Private cross-organization menu
  access is unapproved and must default to deny.
- Billnosh is the catalog source of truth. Provider-specific item IDs and
  channel field mappings belong to integration contracts. External edits
  should be returned as differences for review, not silently written into the
  canonical catalog.
- Finalizing an invoice must trigger recipe consumption once when inventory
  is introduced, even if the invoice is unpaid. KOT dispatch, payment, and
  reprinting must not trigger a separate deduction. Event and recovery
  contracts still require approval.
- Finalized invoice changes use explicit correction/void records; dispatched
  KOT changes use amendments. API commands must preserve actor, reason where
  required, and audit history.
- Provider menu APIs must be implemented from current official contracts and
  access agreements. Do not infer Swiggy/Zomato parity from marketing pages.

## Conventions still open

Versioning and the error envelope are fixed by D45. Still open:
pagination/filtering,
optimistic concurrency, rate limits, uploads, request IDs in responses, and
deprecation policy. Record them in the [register](../architecture/decisions.md).

## Authentication transport (D10)

Rust issues an opaque session token in an HttpOnly, Secure, SameSite cookie.
Every request derives the actor from that session, then checks business and
outlet access. Client-supplied business/outlet IDs are untrusted inputs.

## Real-time

Authorized WebSocket connections at `/ws` will push order, kitchen, table, and
payment changes. Event names such as `order.created` or `kot.created` are
illustrative only. The database is the record: a transactional outbox
(proposed) feeds publication, Valkey pub/sub may fan out across API
instances, and clients re-fetch state after reconnecting.

## External integrations

Delivery-provider and payment-gateway adapters live in `integrations` and
`payments`. Provider menu publishing is planned after the canonical Billnosh
catalog; each provider adapter owns its external IDs, capabilities,
validation, sync state, and errors. Webhooks need signature verification,
replay protection, idempotency, normalization, retries, and reconciliation.
Provider access (Swiggy, Zomato, gateways) must be confirmed commercially
first.
