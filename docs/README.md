# Billnosh documentation

This is the starting point for developers, reviewers, and AI agents working on
Billnosh. Read this page before choosing a task or changing the project.

## Status and scope

**Current state: project foundation only.** The web app has an intentionally
empty root page and empty route-group folders. The Rust API boots with
validated configuration, request IDs, graceful shutdown and health routes;
the worker is a placeholder that exits. Local Compose provides
PostgreSQL 18, Valkey 9, Mailpit, and an opt-in observability profile. Tooling
for formatting, linting, unit and end-to-end tests, license checks, and CI is
configured, but no database schema, business endpoints, authentication, business logic,
production infrastructure, or application screens have been implemented.
Some dependencies and directories exist for future work; their presence does
not mean the feature is available.

**Approval gate:** No Stage 1 feature work is approved by these documents.
For each major module, finalize requirements, prepare wireframes where
applicable, obtain UI and implementation approval, implement and validate the
module, demonstrate it, and obtain review before starting the next one. Do not
create test cases or test files until explicitly requested.
Stage 0 foundation work also needs its own approval when it goes beyond the
existing scaffold. Documentation is not an instruction to implement a roadmap.

## Where to start

**For Cursor:** attach the [planning prompt](../CURSOR_RULES.md#copy-into-cursor-for-a-planning-review)
and name one [ledger task](workflows/roadmap.md#execution-ledger). Check
[open gates](../PENDING_REQUIREMENTS.md#execution-readiness-audit) before
assigning work. The [forecast](workflows/product-plan.md#delivery-forecast)
is a capacity model, not a commitment or implementation instruction.

| Reader                      | Suggested reading order                                                                                                                                                                                                          |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Everyone                    | This page, [product requirements](product.md), [architecture](architecture/README.md), [roadmap](workflows/roadmap.md)                                                                                                           |
| Frontend developer          | [Onboarding](workflows/onboarding.md), [frontend](frontend/README.md), [product plan](workflows/product-plan.md), [API](api/README.md), [testing](workflows/testing.md)                                                          |
| Backend developer           | [Onboarding](workflows/onboarding.md), [backend](backend/README.md), [product plan](workflows/product-plan.md), [database](database/README.md), [roles and permissions](security/roles-and-permissions.md), [API](api/README.md) |
| Product, design, or QA      | [Product requirements](product.md), [product plan](workflows/product-plan.md), [roadmap](workflows/roadmap.md), [frontend](frontend/README.md), [testing](workflows/testing.md)                                                  |
| Operations                  | [Onboarding](workflows/onboarding.md), [deployment](deployment/README.md), [security](security/README.md)                                                                                                                        |
| AI agent or new contributor | [Contributing guide](../CONTRIBUTING.md), [contributor workflow](workflows/README.md), [decisions](architecture/decisions.md), and the documents for the assigned module                                                         |

## Documentation map

- [Competitive analysis](research/COMPETITIVE_ANALYSIS.md) and
  [feature comparison matrix](research/FEATURE_COMPARISON_MATRIX.md):
  public evidence, research limitations and proposed discovery priorities.
- [Product requirements](product.md): users, restaurant workflows, scope, and
  future capabilities.
- [Architecture](architecture/README.md): system boundaries, stack, monorepo,
  and responsibilities.
- [Decision register](architecture/decisions.md): agreed directions,
  recommendations, and open questions.
- [Product and implementation plan](workflows/product-plan.md): consolidated
  product decisions, menu/provider plan, POS/inventory workflows, staged
  delivery, estimates, blockers, and instructions for AI contributors.
- [Restaurant capability baseline](workflows/capability-baseline.md):
  planned capabilities, outstanding operational details, and stage mapping.
- [Database](database/README.md): conceptual model, data integrity, and
  migration expectations.
- [API](api/README.md): planned REST, OpenAPI, and real-time contracts.
- [Frontend](frontend/README.md): feature organization, UI principles, and
  delivery workflow.
- [Backend](backend/README.md): Rust domain boundaries and development
  principles.
- [Security](security/README.md): tenant isolation and security requirements.
- [Roles and permissions](security/roles-and-permissions.md): planned
  organization/outlet access scopes, role combination, default role families,
  sensitive operations, and unresolved grants.
- [Deployment](deployment/README.md): local infrastructure and future
  production concerns.
- [Contributor workflow](workflows/README.md), [onboarding](workflows/onboarding.md),
  [roadmap](workflows/roadmap.md), [restaurant workflows](workflows/restaurant-operations.md),
  and [testing](workflows/testing.md).

The existing guides also cover development setup, API standards, security,
deployment, future extensibility, and technical-debt decisions. Use the
architecture extension review and [pending checklist](../PENDING_REQUIREMENTS.md)
rather than creating duplicate documents for the same topics.

## How to interpret these documents

**Current** describes the repository today. **Agreed direction** records the
user's stated requirements and decisions. **Proposed** describes a candidate
design that requires review; examples are not contracts. **Open** means no
decision has been made. Product and engineering requirements are not evidence
that a control or feature has already been implemented.

When decisions change, update the relevant document and
[decision register](architecture/decisions.md), explain the impact, and avoid
leaving conflicting instructions. Keep the
[product plan](workflows/product-plan.md) aligned with the product, roadmap,
security, database, backend, and frontend guides. The root
[README](../README.md) provides executable setup commands, the
[contributing guide](../CONTRIBUTING.md) lists conventions and checks, and the
root [project specification](../PROJECT_MASTER_SPEC.md) summarizes the
foundation.
