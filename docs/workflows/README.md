# Billnosh contributor and AI-agent workflow

[Documentation home](../README.md) | [Onboarding](onboarding.md) |
[Roadmap](roadmap.md) | [Testing](testing.md) |
[Product plan](product-plan.md) |
[Decision register](../architecture/decisions.md)

## Start here

1. Read the [documentation index](../README.md), product requirements,
   [product and implementation plan](product-plan.md), architecture, roadmap,
   decision register, and discipline-specific guide.
2. Inspect the actual repository and current task before making assumptions.
   The existence of a directory or dependency is not proof of a feature.
3. Identify the authorized scope and task IDs. Apply
   [D44](../architecture/decisions.md#decision-authority): resolve routine
   details independently and isolate work awaiting a material owner decision.
4. Do not implement future modules without explicit stage approval. The
   product plan and roadmap describe intended capabilities, not implemented
   behavior or authorization to begin development.

## For each approved module

1. Finalize scope, actors, business/outlet permissions, user journeys, edge
   cases, and acceptance criteria. Record open decisions and dependencies.
2. For UI work, prepare wireframes and obtain UI approval before development.
3. Agree on domain ownership, database changes, migrations, API and real-time
   contracts, error behavior, audit needs, and operational implications.
4. Implement backend and frontend only within the approved module. Preserve
   independently developable boundaries and server-authoritative rules.
5. Validate with relevant existing checks, including isolation and financial
   behavior where relevant; verify responsiveness, accessibility, failures,
   and recovery. Do not create test cases or files until explicitly requested.
6. Document how to run and verify the feature, demonstrate it, and obtain
   review before proceeding to the next major module.

## Repository practices

Use the existing project structure and naming; avoid giant components, duplicate
business logic, unnecessary crates, premature services, or silently ignored
errors. Add shared TypeScript packages only when their contracts and consumers
are known. Keep SQL migrations and dependency changes reviewable. Never commit
secrets or production customer data. Update the relevant docs and decision
register when behavior or agreed design changes.

Root package scripts orchestrate frontend and Rust checks, with `:web` and
`:rust` variants so each side can be worked on independently. They do not
create missing tests or services. CI (`.github/workflows/ci.yml`) runs the
web or Rust jobs only when those parts change. API generation reports a clear
error until the Rust API exports an OpenAPI document. See the
[contributing guide](../../CONTRIBUTING.md) for conventions and
[onboarding](onboarding.md) for precise current commands and limitations.
