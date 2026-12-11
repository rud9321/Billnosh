## What and why

<!-- Summarise the change and link the approved stage, module, or issue. -->

## Scope checklist

- [ ] Change is within the approved stage/module (see `docs/workflows/roadmap.md`).
- [ ] Business rules, permissions, and money calculations live in Rust, not the frontend.
- [ ] Every new backend operation enforces business and outlet scope.
- [ ] Database changes are new SQLx migrations (no edits to applied migrations).
- [ ] API changes update the OpenAPI spec and regenerated client (`pnpm generate:api`).
- [ ] Tests added for new behavior; tenant-isolation and financial cases where relevant.
- [ ] Docs and `docs/architecture/decisions.md` updated if behavior or design changed.
- [ ] No secrets, real credentials, or customer data committed.

## How to verify

<!-- Commands and steps a reviewer can run. -->
