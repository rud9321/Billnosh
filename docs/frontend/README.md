# Billnosh frontend guide

[Documentation home](../README.md) | [Product](../product.md) |
[API](../api/README.md) | [Roadmap](../workflows/roadmap.md) |
[Testing](../workflows/testing.md) |
[Product plan](../workflows/product-plan.md)

## What exists today

`apps/web` (`@billnosh/web`) is a Next.js 16 App Router app with a root layout
and an intentionally empty root page. Route-group folders exist but contain no
pages or layouts yet. Tailwind 4, TypeScript (via `@billnosh/config`), ESLint,
Vitest, and shadcn/ui configuration (`components.json`) are in place. F03 added
design tokens, accessible primitives and formatting helpers (below); no
screens, providers, auth flow, or API integration exist.

### Design foundation (F03)

- **Tokens** live in `src/styles/globals.css` (`@theme`): navy `primary`
  (#002150), orange `highlight` (#F86800), semantic `destructive`, `success`,
  `warning`, `info`, `muted`, `border`, `input`, `ring`, plus Inter via
  `next/font` with a Devanagari fallback. Orange surfaces always carry navy
  text (white on orange is only 3:1); never use orange as body text on white.
  Contrast was checked against WCAG 2.2 AA. One `:focus-visible` outline and
  `prefers-reduced-motion` handling are global.
- **Primitives:** `components/ui` (`Button` with `loading`, `Input`,
  `Textarea`, `Select`, `Label`), `components/forms/field.tsx` (binds label,
  hint and error to a control through `aria-describedby`/`aria-invalid`),
  `components/common` (`Alert`, `LoadingState`, `EmptyState`, `ErrorState`,
  `AccessDeniedState`). Controls are at least 44px tall for touch.
- **Locale:** `lib/utils/format.ts` formats for `en-IN` (launch locale; other
  languages need approval). `formatMoney` hands the API string to `Intl` as an
  exact decimal, never as a JavaScript number, and shows a dash for malformed
  input. Dates are displayed in an explicit time zone (default `Asia/Kolkata`;
  pass the outlet's zone) with `Intl`, because `date-fns` alone uses the
  browser's zone. Keep `date-fns` for parsing and date arithmetic.

## Route groups and URLs

Route groups (folders in parentheses) don't change URLs; each gets its own
`layout.tsx` when its first page is built, which is how POS and kitchen get
full-screen layouts while the back office keeps a sidebar.

| Group          | URLs                                                                                                                               | Layout intent                              |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `(auth)`       | `/login`, `/register`, `/forgot-password`                                                                                          | Minimal, centered                          |
| `(platform)`   | `/platform-admin/{dashboard,businesses,subscriptions,settings}`                                                                    | Platform admin shell                       |
| `(backoffice)` | `/dashboard/{overview,outlets,employees,menus,products,floors,tables,payments,customers,integrations,reports,settings}`, `/orders` | Sidebar with business/outlet switcher      |
| `(pos)`        | `/pos`                                                                                                                             | Full-screen, touch-first, keyboard-capable |
| `(kitchen)`    | `/kitchen`                                                                                                                         | Full-screen KDS, large type                |
| `(public)`     | `/order/[businessSlug]/[outletSlug]`                                                                                               | Customer-facing, mobile-first, SSR         |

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
`@billnosh/api-client` (generated types and client, used through
`src/lib/api/client.ts`); `packages/validation` (Zod schemas once a second app needs them).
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

Modern, professional, accessible, responsive. The back-office menu editor and
POS item picker are separate task-focused screens that use the same authorized
catalog and API contracts.

The pilot POS targets desktop/touchscreen terminals, tablets, and phones,
including full cashier functionality on phones. Keep one workflow and adapt
the layout by viewport: desktop can show categories, item grid, and cart
together; smaller layouts may collapse or rearrange panels.
Support keyboard navigation/shortcuts as well as large touch targets. Plan
favorites, search, item shortcodes, quantity entry, quick variants/add-ons, and
clear out-of-stock states. Define supported devices, browser/native delivery,
and offline behavior before implementation.

Organization menu sharing and customer-facing publication are separate
controls. Show imported public templates as independent copies. Private-menu
sharing must remain denied until its permission model is approved.
Channel-specific values and sync errors belong in integration workflows; do
not silently import external channel changes into the Billnosh catalog.
Readable KDS with station filters and timers remains a specialized layout.
Owner views show only authorized businesses and outlets. Wireframes and UI
approval come before implementation.

## Starting an approved module

1. Read product, product plan, roadmap, API, security, and decisions for scope.
2. Confirm users, permissions, states, routes, API contract, edge cases.
3. Wireframes → UI approval.
4. Build in `src/features/<feature>`; add shadcn primitives as needed.
5. Integrate the generated API client and validate the approved behavior.
   Do not add test cases or test files until explicitly requested.
6. Demonstrate, update docs, get review.
