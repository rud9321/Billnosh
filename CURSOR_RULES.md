# Cursor Rules for Billnosh

- Before making changes, read [DEVELOPMENT_INSTRUCTIONS.md](DEVELOPMENT_INSTRUCTIONS.md)
  and [PRD.md](PRD.md), then consult the relevant linked requirements and
  architecture documents.
- Treat the existing product documents as canonical; do not duplicate
  requirements or make unapproved changes.
- Follow the [roadmap](docs/workflows/roadmap.md) in order. Implement only the
  current user-approved scope; do not start future stages without instruction.
- If a requirement is missing, ambiguous, or contradictory, ask before
  implementing. Do not invent product behavior.
- Inspect the existing code first. Make surgical changes, reuse project
  conventions, and avoid unrelated refactors, dependencies, and files.
- Prefer existing components, hooks, utilities, services, and types over
  duplicate implementations. Create shared abstractions only when justified
  by approved requirements.
- Do not create test cases or test files until the user explicitly requests
  them. Existing checks may be run without adding test artifacts.
- Validate the requested behavior with the smallest relevant checks. Report
  changed files and validation briefly, then wait for the next instruction.
