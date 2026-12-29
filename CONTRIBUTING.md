# Contributing to Billnosh

This guide applies to people and AI agents. Start with the
[documentation guide](docs/README.md) and the
[contributor workflow](docs/workflows/README.md).

## Ground rules

1. Work only on an approved stage and module from the
   [roadmap](docs/workflows/roadmap.md). Apply
   [D44](docs/architecture/decisions.md#decision-authority) to distinguish
   routine choices from material owner decisions; record decisions in the
   [decision register](docs/architecture/decisions.md).
2. Rust owns business rules, authorization, money, and order state. The
   frontend owns presentation and interaction. Never connect the frontend to
   PostgreSQL.
3. Every backend operation must enforce business and outlet scope. A
   client-supplied ID or selected outlet is never proof of permission.
4. Never commit secrets, real credentials, or customer data.

## Local checks

| Area     | Command                                                   |
| -------- | --------------------------------------------------------- |
| Format   | `pnpm format` (web/docs), `cargo fmt --all` (Rust)        |
| Web      | `pnpm lint:web`, `pnpm typecheck:web`, `pnpm test:web`    |
| Rust     | `pnpm lint:rust`, `pnpm typecheck:rust`, `pnpm test:rust` |
| Licenses | `cargo deny check` (requires `cargo install cargo-deny`)  |

The combined `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`
run both the web and Rust steps; frontend-only contributors can use the
`:web` variants without installing Rust. CI runs the same checks for the
parts of the repository that changed.

## Conventions

- **Naming:** kebab-case for apps, packages, routes, and folders;
  snake_case for Rust modules; Rust crates are named `billnosh-<domain>`.
- **Rust:** add dependencies through `[workspace.dependencies]` in the root
  `Cargo.toml` and reference them with `<name>.workspace = true`. Respect
  the crate dependency direction in the [backend guide](docs/backend/README.md).
- **Database:** add a new SQLx migration for every schema change; never edit
  an applied migration. Run `cargo sqlx prepare --workspace` after changing
  checked queries and commit `.sqlx/`.
- **API:** run `pnpm generate:api` after any route or schema change and commit
  `openapi.json` and `schema.d.ts`; do not hand-write duplicate response types.
- **Frontend:** feature code lives in `apps/web/src/features/<feature>`;
  `components/ui` holds only reusable design-system primitives.
- **Commits and PRs:** small, focused changes; complete the pull request
  checklist.

## Licensing

Billnosh is proprietary (see [LICENSE](LICENSE)). Only add dependencies
whose licenses are permitted by [deny.toml](deny.toml) for Rust, or that are
reviewed and approved for JavaScript. Avoid AGPL/GPL components unless
explicitly approved.
