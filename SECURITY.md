# Security policy

Billnosh is under active foundation development. Authentication,
authorization, tenant isolation, and production hardening are **not yet
implemented**; do not deploy this code to production or load real customer
data.

## Reporting a vulnerability

Do not open a public issue for security problems. Report privately to the
project maintainers through the agreed private channel (to be published
before any production release), including steps to reproduce, impact, and
affected components.

## Expectations for contributors

- Never commit secrets, credentials, tokens, or customer data. `.env` files
  are ignored; only `.env.example` with placeholders is tracked.
- Enforce business and outlet scope on every backend operation; treat all
  client-supplied identifiers as untrusted.
- Keep dependency licenses and advisories clean (`cargo deny check`).
- See the [security guide](docs/security/README.md) for the full model.
