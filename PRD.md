# Billnosh Product Requirements Document

This file is the entry point to Billnosh's product requirements. The detailed
requirements remain in the existing canonical documents; keep them there
rather than duplicating them in this file.

## Authoritative product documents

For AI handoff start with the [Cursor planning prompt](CURSOR_RULES.md#copy-into-cursor-for-a-planning-review),
then use the [task ledger](docs/workflows/roadmap.md#execution-ledger),
[readiness audit](PENDING_REQUIREMENTS.md#execution-readiness-audit) and
[delivery forecast](docs/workflows/product-plan.md#delivery-forecast).
The ledger proposes implementation order; only an explicit approval opens a task.

- [Project master specification](PROJECT_MASTER_SPEC.md): product summary,
  non-negotiable architecture rules, current foundation, and delivery gates.
- [Product requirements](docs/product.md): product vision, scope, and major
  functional areas.
- [Product and implementation plan](docs/workflows/product-plan.md): agreed
  behavior, planned capabilities, open decisions, and provisional effort.
- [Decision register](docs/architecture/decisions.md): authoritative record of
  agreed product and architecture decisions.
- [Development roadmap](docs/workflows/roadmap.md): required stage sequence and
  stage exit criteria.

## How to apply these requirements

Treat the linked documents as the source of truth for approved requirements.
Follow the roadmap sequence and do not begin a stage or feature without the
user's instruction and required approval. Apply
[D44](docs/architecture/decisions.md#decision-authority) to open details:
resolve routine choices independently, preserve confirmed decisions and
hold only work dependent on a material owner decision.

Update the relevant canonical document when the user approves a requirement
change; do not maintain a second copy of the same requirement here.

Development workflow and implementation constraints are in
[DEVELOPMENT_INSTRUCTIONS.md](DEVELOPMENT_INSTRUCTIONS.md) and
[CURSOR_RULES.md](CURSOR_RULES.md). Those files guide implementation but do not
change product requirements.
