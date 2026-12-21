# Billnosh frontend guide

[Documentation home](../README.md) | [Product](../product.md) |
[API](../api/README.md) | [Roadmap](../workflows/roadmap.md) |
[Testing](../workflows/testing.md)

## What exists today

`apps/web` (`@billnosh/web`) is a Next.js 16 App Router app with a branded
landing page, route-group layouts, a Stage 0 `Button` primitive, and a
typed `@billnosh/api-client` wired through same-origin `/api` rewrites to the
Rust API. Stage 1 screens exist as clickable wireframes for UI review.
Authentication and tenant APIs are not implemented yet.

## Route groups and URLs

Route groups (folders in parentheses) don't change URLs; each gets its own
`layout.tsx` when its first page is built, which is how POS and kitchen get
full-screen layouts while the back office keeps a sidebar.

| Group          | URLs                                                                                                                               | Layout intent                         |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `(auth)`       | `/login`, `/register`, `/forgot-password`                                                                                          | Minimal, centered                     |
| `(platform)`   | `/platform-admin/{dashboard,businesses,subscriptions,settings}`                                                                    | Platform admin shell                  |
| `(backoffice)` | `/dashboard/{overview,outlets,employees,menus,products,floors,tables,payments,customers,integrations,reports,settings}`, `/orders` | Sidebar with business/outlet switcher |
| `(pos)`        | `/pos`                                                                                                                             | Full-screen, touch-first              |
| `(kitchen)`    | `/kitchen`                                                                                                                         | Full-screen KDS, large type           |
| `(public)`     | `/order/[businessSlug]/[outletSlug]`                                                                                               | Customer-facing, mobile-first, SSR    |

The table for QR ordering comes from a QR token (query string or later
segment), not from the path. Whether the active business/outlet also appears
in back-office URLs is an open decision.

## Source layout

- `src/app`: routes and layouts only; compose features here.
- `src/components/ui`: shadcn/ui primitives (added with `pnpm dlx shadcn add`).
  `layouts`, `navigation`, `forms`, `data-tables`, `common`: shared building blocks.
- `src/features/<feature>`: everything specific to one feature. Create
  `components/`, `hooks/`, `api/`, `schemas/`, `types/`, `utils/` inside a
  feature only when needed. Features: authentication, businesses, outlets,
  employees, permissions, platform-admin, subscriptions, settings, menus,
  products, floors, tables, pos, orders, takeaway, kitchen, payments,
  customers, integrations, reports.
- `src/hooks`, `src/stores` (Zustand), `src/providers`, `src/config`,
  `src/styles`, and `src/lib/{api,websocket,auth,permissions,utils}` for
  shared concerns. `lib/utils` exports the `cn` class helper.

**Shared packages:** `@billnosh/config` (tsconfig presets, in use);
`packages/api-client` (generated types/client, created with the first
endpoint); `packages/validation` (Zod schemas once a second app needs them).
shadcn components stay in `apps/web` until desktop needs them.

## Rules

- Business rules, money, and permissions are enforced by Rust. UI permission
  checks only hide controls; they never grant access.
- Use generated API types; never hand-write response types. TanStack Query
  owns server state; Zustand only client UI state.
- Keep POS and KDS screens as client components so they can later run in a
  static Tauri build; avoid server actions there.
- Load React Konva only on the client: `dynamic(() => import(...), { ssr: false })`.
- Use `date-fns` for dates; display money from API string values without
  floating-point arithmetic.
- Every flow needs loading, empty, validation, network-error,
  permission-denied, and recovery states.

## UI requirements

Modern, professional, accessible, responsive. Minimal clicks for frequent
tasks. Touch-friendly POS. Readable KDS with station filters and timers. Owner
views work on any device and show only authorized businesses and outlets.
Wireframes and UI approval come before implementation.

## Starting an approved module

1. Read product, roadmap, API, security, and decisions for scope.
2. Confirm users, permissions, states, routes, API contract, edge cases.
3. Wireframes → UI approval.
4. Build in `src/features/<feature>`; add shadcn primitives as needed.
5. Integrate generated API client; add Vitest and Playwright tests.
6. Demonstrate, update docs, get review.
