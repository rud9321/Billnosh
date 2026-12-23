# Billnosh Development Instructions

## 1. Follow the product documentation

- Treat [PRD.md](PRD.md) and its linked canonical documents as the source of
  truth.
- Develop only features, modules, and functionality explicitly documented and
  approved by the user.
- Do not add features, enhancements, or assumptions without approval.
- Do not change agreed requirements independently.

## 2. Develop step by step

- Work module by module and feature by feature, in the sequence defined by the
  [roadmap](docs/workflows/roadmap.md).
- Complete the approved scope before moving to another step.
- Do not skip steps or start a future module without instruction.
- Keep changes consistent with previously developed modules.

## 3. Avoid unnecessary work

- Do not create unnecessary documents, test plans, reports, files, sample
  features, or dummy functionality.
- Do not add dependencies, architecture, libraries, or abstractions unless
  required by approved requirements.
- Do not duplicate existing functionality.
- Skip unit-test development for now; do not add or modify unit tests unless
  the user explicitly requests them.
- Do not create test cases or test files until the user explicitly requests
  them. Use relevant existing non-unit checks and manual verification when
  useful, without adding test artifacts. Report verification limitations.

## 4. Control scope

- Implement only the requested scope.
- Apply [D44 decision authority](docs/architecture/decisions.md#decision-authority).
  Resolve routine product, architecture and implementation choices independently.
  A technical review or an open checklist item is not automatically an owner gate.
- Explain why a technical dependency is necessary before introducing it.
- Record material trade-offs as **Approval required** and follow the D44
  procedure. Continue independent authorized work while a decision is pending.

## 5. Development approach

For each implementation instruction:

1. Understand the requested functionality and its acceptance criteria.
2. Inspect the existing project structure and relevant implementation.
3. Identify the files that need to be created or modified.
4. Implement only the requested functionality.
5. Follow existing project conventions and first look for functionality that
   can be reused rather than duplicated.
6. Summarize the result and list the files changed.

## 6. Code quality and consistency

- Write clean, maintainable, reusable code.
- Prefer existing components, hooks, utilities, services, types, and packages.
  Extract shared functionality only when an approved need justifies it; avoid
  speculative abstractions.
- Prefer the simplest implementation that meets approved requirements.
- Avoid unnecessary refactoring and unrelated changes.
- Preserve existing behavior outside the requested scope.

## 7. Development communication

- Before implementation, briefly state what you understood.
- Ask for owner approval only when required under D44, with a recommendation,
  alternatives, comparative impact and the consequence of delay.
- After implementation, provide a short summary of completed work and
  validation.

## 8. Final rule

Develop efficiently while maintaining the approved requirements. Follow the
documentation and agreed scope, work step by step, and wait for the next
development instruction after completing the current scope.
