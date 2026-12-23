# Cursor Rules for Billnosh

## Start here

**Default: planning only.** This file, a task ID or a roadmap checkbox is
not permission to write code. Include this file explicitly in Cursor's
context; do not assume the editor automatically loads it.

1. Read [development instructions](DEVELOPMENT_INSTRUCTIONS.md) and
   [PRD](PRD.md). Use the [decision register](docs/architecture/decisions.md)
   for confirmed behavior and supersessions, not examples or market research.
2. Find the exact ID in the [execution ledger](docs/workflows/roadmap.md#execution-ledger).
   Read its epic, assignment contract and prerequisite waves. `R3/18` means
   sections 3 and 18 of [pending requirements](PENDING_REQUIREMENTS.md);
   `D3/21` means decisions D3 and D21. `D01` and `R01` in the ID column are
   tasks, not decisions or checklist entries.
3. Check the [readiness audit](PENDING_REQUIREMENTS.md#execution-readiness-audit),
   linked discipline guides and current repository. Apply
   [D44 decision authority](docs/architecture/decisions.md#decision-authority)
   before escalating anything. Do not reopen confirmed decisions.

## Decision authority

- Decide routine product details, technology, organization, database/API
  design, standards, security improvements, architecture patterns and normal
  sequencing independently within scope. A missing detail is not by itself
  a reason to ask the owner.
- Never finalize material scope, cost, commercial, architectural, legal or
  operational trade-offs for the owner. Record **Approval required** in the
  [queue](PENDING_REQUIREMENTS.md#owner-approval-queue). Pause only affected
  work and continue independent authorized work.
- When needed: explain the problem, recommend an option and why, compare
  at least one alternative on scope, effort, recurring cost, complexity and
  long-term impact, explain delay consequences and request one decision.

### Copy into Cursor for a planning review

```text
Billnosh | PLANNING ONLY | F01
Read CURSOR_RULES.md and follow Start here. Inspect the actual repository.
Return the task purpose, requirements and decision IDs, prerequisite evidence,
affected files, proposed changes, explicit exclusions, unresolved inputs and
observable completion criteria. Separate approved facts from proposals.
Do not edit files, install packages, start services or implement anything.
Stop after the readiness report.
```

For later implementation, require separate authorization defining scope.
A review prompt never becomes implementation permission. Sequence tasks
within that scope independently. Return IDs, status, changed files, evidence,
remaining risks and blocked dependencies; stop at the authorization boundary.

## Execution constraints

- Before making changes, read [DEVELOPMENT_INSTRUCTIONS.md](DEVELOPMENT_INSTRUCTIONS.md)
  and [PRD.md](PRD.md), then consult the relevant linked requirements and
  architecture documents.
- Treat the existing product documents as canonical; do not duplicate
  requirements or make unapproved changes.
- Keep the user-supplied restaurant POS reference anonymous in product
  documentation, including source URLs; describe its findings without naming it.
- Follow the [roadmap](docs/workflows/roadmap.md) in order. Implement only the
  current user-approved scope; do not start future stages without instruction.
- Resolve ambiguity from confirmed decisions and repository evidence first.
  Escalate only material trade-offs under D44.
- Inspect the existing code first. Make surgical changes, reuse project
  conventions, and avoid unrelated refactors, dependencies, and files.
- Prefer existing components, hooks, utilities, services, and types over
  duplicate implementations. Create shared abstractions only when justified
  by approved requirements.
- Skip unit-test development for now. Do not create test cases or test files
  until the user explicitly requests them. Existing non-unit checks may be run
  without adding test artifacts; report verification limitations.
- Validate the requested behavior with the smallest relevant checks. Report
  changed files and validation briefly, then wait for the next instruction.
