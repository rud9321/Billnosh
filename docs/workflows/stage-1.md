# Stage 1 — Multi-tenant SaaS

[Documentation home](../README.md) | [Roadmap](roadmap.md) |
[Product](../product.md) | [Security](../security/README.md) |
[Decisions](../architecture/decisions.md)

**Status: requirements and wireframes for review.** This document does not
approve implementation. UI approval is required before Stage 1 code is built.

## Outcome

An authorized owner can register, sign in, create a business, add and manage
outlets, and see only that business. A second business cannot read or change
the first business's data.

## In scope

- Account registration, sign-in, sign-out, and password recovery.
- Rust-owned sessions in HttpOnly cookies (D10).
- Business registration, profile, and settings.
- Outlet create, list, and update.
- Owner role for the registering user, with server-side business and outlet
  checks.
- Tenant isolation tests.

## Out of scope

These stay on later stages or remain open:

- Employee invitations, staff profiles, and outlet assignments (Stage 2).
- Custom roles and a full permission matrix beyond the owner (decision 2).
- Platform admin, subscriptions, and billing of Billnosh itself.
- MFA.
- Menus, floors, POS, kitchen, and reports.

## Actors

| Actor            | Stage 1 capability                                             |
| ---------------- | -------------------------------------------------------------- |
| Visitor          | Register, sign in, request password recovery.                  |
| Signed-in user   | Create the first business, switch businesses they belong to.   |
| Business owner   | Manage that business profile and its outlets.                  |
| Other businesses | No access. Isolation is enforced by the API, not by hidden UI. |

## Journeys

1. **Register:** visitor creates an account, then sets up the business and
   first outlet, then lands on the dashboard.
2. **Sign in:** owner signs in and reaches the dashboard for the last or only
   business.
3. **Recover access:** owner requests a reset link and sets a new password.
4. **Manage outlets:** owner lists outlets, adds another outlet, and edits
   outlet details.
5. **Update business:** owner edits business name, legal name, and contact
   details.
6. **Sign out:** session ends; dashboard routes require sign-in again.

## Screens for UI review

| Screen            | URL                      | Purpose                     |
| ----------------- | ------------------------ | --------------------------- |
| Sign in           | `/login`                 | Email and password.         |
| Create account    | `/register`              | Name, email, password.      |
| Forgot password   | `/forgot-password`       | Request a reset email.      |
| Business setup    | `/onboarding`            | Business plus first outlet. |
| Dashboard         | `/dashboard/overview`    | Owner home after setup.     |
| Outlets           | `/dashboard/outlets`     | List outlets.               |
| Add outlet        | `/dashboard/outlets/new` | Create an outlet.           |
| Business settings | `/dashboard/settings`    | Edit business profile.      |

Wireframes use sample data. Forms do not call the API yet.

## Proposed decisions (not yet agreed)

Record these in the decision register only after approval.

| Topic             | Proposal                                                                      |
| ----------------- | ----------------------------------------------------------------------------- |
| Session lifetime  | 7 days, renewed on activity. Sign-out revokes the session.                    |
| Password recovery | Email reset link via Mailpit locally. No MFA in Stage 1.                      |
| CSRF              | SameSite=Lax cookie plus Origin check on mutating requests.                   |
| Stage 1 roles     | Registering user becomes owner of the new business. Invites wait for Stage 2. |
| Back-office URLs  | Keep `/dashboard/...`. Active business and outlet live in session context.    |
| Onboarding        | Create the user first, then business and first outlet, then dashboard.        |

## Acceptance criteria

- Owner can complete register → onboarding → dashboard.
- Owner can add a second outlet and edit business settings.
- Unauthenticated users cannot open dashboard routes.
- Business A cannot read or update Business B outlets, even with guessed IDs.
- Passwords are hashed with Argon2id; session tokens are stored hashed.
- OpenAPI documents the Stage 1 endpoints and the TypeScript client is
  regenerated.

## Review

Approve or request changes to the wireframes and the proposed decisions
above. Implementation starts only after that approval.
