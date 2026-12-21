# Billnosh Product Requirements Document

This file is the entry point to Billnosh's product requirements. The detailed
requirements remain in the existing canonical documents; keep them there
rather than duplicating them in this file.

## Authoritative product documents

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
user's instruction and required approval. Do not turn planned or open items
into implementation assumptions. If documents conflict or a requirement is
unclear, pause and ask for clarification before implementing.

Update the relevant canonical document when the user approves a requirement
change; do not maintain a second copy of the same requirement here.

Development workflow and implementation constraints are in
[DEVELOPMENT_INSTRUCTIONS.md](DEVELOPMENT_INSTRUCTIONS.md) and
[CURSOR_RULES.md](CURSOR_RULES.md). Those files guide implementation but do not
change product requirements.
