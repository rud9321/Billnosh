# Billnosh API and real-time guide

[Documentation home](../README.md) | [Backend](../backend/README.md) |
[Frontend](../frontend/README.md) | [Security](../security/README.md)

## Current state

Stage 0 exposes `GET /api/v1/health` (and `/healthz`) from `apps/api`. The
OpenAPI document lives at `packages/api-client/openapi.json` and is exported
with `pnpm openapi:export` (or `cargo run -p billnosh-api -- --export-openapi
...`). `pnpm generate:api` regenerates `packages/api-client/src/schema.d.ts`.
WebSockets and business endpoints are not implemented yet.

## Same-origin routing (D9)

In every environment the browser sees one origin:

| Path       | Served by             |
| ---------- | --------------------- |
| `/api/*`   | Rust API (REST)       |
| `/ws`      | Rust API (WebSockets) |
| everything | Next.js               |

Production uses Caddy. In local development the same layout will be provided
by a Next.js rewrite or local Caddy config when the first endpoint is built
(Stage 0 follow-up). The frontend therefore calls relative URLs such as
`/api/v1/...` and never needs CORS or cross-site cookies.

## Contract pipeline (D11)

```text
Rust handlers + utoipa / utoipa-axum annotations
  -> export step writes packages/api-client/openapi.json   (no running server)
  -> pnpm generate:api  (openapi-typescript)
  -> packages/api-client/src/schema.d.ts
  -> typed client (openapi-fetch) used by apps/web, later desktop/mobile
```

- The export step will be a small binary or test in `apps/api` that
  serializes the Utoipa `OpenApi` document; it is added with the first route.
- `packages/api-client` gets its `package.json` (with `openapi-fetch`) at the
  same time.
- CI will regenerate both files and fail if the committed copies differ.
- Frontend Zod schemas are for form UX only; Rust always validates.

## Endpoint checklist

Before adding an endpoint, agree: purpose, actor, business/outlet scope,
request/response, validation, authorization, errors, transaction and
idempotency needs, audit entries, compatibility, and tests.

## Conventions still open

Versioning (proposed `/api/v1`), error envelope, pagination/filtering,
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
`payments`. Webhooks need signature verification, replay protection,
idempotency, normalization, retries, and reconciliation. Provider access
(Swiggy, Zomato, gateways) must be confirmed commercially first.
