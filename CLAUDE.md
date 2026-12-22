# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server at localhost:8080
npm run build      # Production build to /dist
npm run build:dev  # Dev-mode build
npm run lint       # ESLint
npm run preview    # Preview production build
```

**Testing**:
```bash
npm run test          # vitest unit tests (run once)
npm run test:watch    # vitest in watch mode
npm run test:e2e      # Playwright E2E (requires built app at :4173)
npm run test:all      # unit + E2E
```

## Architecture

**Stack**: React 18 + TypeScript + Vite + Supabase (PostgreSQL BaaS) + Tailwind CSS + shadcn/ui + React Query + React Router v6.

This is a therapy practice site ("Human Heart" / Gestalt therapy) with a public marketing site, bilingual (EN/RU) support, a client booking system, and an admin dashboard.

### Routing (`src/App.tsx`)
- `/` → English homepage
- `/:lang` → Language-prefixed routes (`/ru`, `/en`)
- `/admin/login` → Admin auth
- `/admin` → Protected admin dashboard
- `/:lang/offer-agreement` → Legal page

### Internationalization
All UI text lives in `src/content/*.ts` as paired export objects (`*EN` / `*RU`). Usage pattern throughout components:
```ts
const t = language === "ru" ? contentRU : contentEN;
```
Language context is provided via `src/contexts/LanguageContext.tsx` (`useLanguage()` hook), persisted in localStorage and driven by route param.

### Static page generation (SEO)
The app is client-rendered and deployed to GitHub Pages, which has no rewrite
rules. The bare app is published as `404.html` so the SPA fallback renders
the right page — but the response status is still 404, and crawlers believe the
status, not the rendered pixels. For a long time every URL in the sitemap was
served as a 404, so only `/` was ever indexed.

`scripts/static-site/plugin.ts` (a Vite plugin, run on `vite build`) therefore
writes a real HTML file for every indexable route, in both languages, plus
`sitemap.xml`. Each file carries that route's own title, description, OG tags,
canonical and hreflang set. It is **not** prerendering — the body is still an
empty `#root` that boots the SPA — it is a fetchable document with an honest
head, which is the part that was missing.

- Route titles/descriptions live in `src/config/pageMetadata.ts` and nowhere
  else. `<PageMeta>` renders them at runtime and the build writes them into the
  files; if the two ever disagree, the indexed head stops matching the page.
  Add a route by adding it there.
- `scripts/static-site/render.ts` is pure (string in, string out) and throws if
  a tag it must replace is missing from `index.html`, so renaming a meta tag
  fails the build instead of silently shipping the homepage's head everywhere.
- `/` is the English homepage prerendered, with its canonical on `/en` (this
  host cannot redirect). `404.html` is written by the plugin from the untouched
  template: never copy `index.html` over it, or `/admin` and the private `/s/`
  and `/c/` links inherit the homepage's canonical and text.
- Every path is checked against `FORBIDDEN_PATH_SEGMENTS` before anything is
  written: `/s/` and `/c/` slugs are capability tokens for video rooms, so
  writing a file at one would publish the room. See
  `src/__tests__/shortLinkIndexing.test.ts`.
- Routes with no generated file (`/admin`, `/s/`, `/c/`, hidden offers,
  `/booking-cancelled`) still fall through to the SPA via `404.html`, which is
  intended — they are all noindex or private.
- Route bodies are **prerendered** at build time: `scripts/static-site/prerender.ts`
  loads each generated page in headless Chromium and writes the rendered
  `#root` back into the file, so the HTML response carries the page's content.
  On by default; `PRERENDER=0` opts out loudly for a quick local build and must
  never be used for a deploy (the e2e suite fails if a build skipped it). A
  route that times out or renders empty **fails the build** rather than
  shipping one blank page invisibly. Both deploy workflows and the CI build job
  install Chromium for this. Read the header comment in that file before
  changing `createRoot` to `hydrateRoot` — it records what was measured.
- **Prerendering couples database content to the deploy cycle.** Whatever a
  route renders at build time is what the HTML says until the next build, so
  session names, descriptions, durations and the published pricing scale are
  all snapshots. Change a price and a human sees the new figure (React
  re-renders over the markup with live data) while a crawler sees the old one
  until something triggers a deploy — so **redeploy after changing pricing or
  session copy**. `rebuild-frontend.yml` does this nightly (04:00 UTC) and can
  be run by hand from the Actions tab; it is the *only* thing a schedule may
  point at, because `deploy-production.yml` also applies migrations and
  redeploys the booking function, which must never run unattended on a timer.
  `rebuildWorkflow.test.ts` fails if a backend step appears in it.
- Only `#root` is prerendered, so head tags injected at runtime are not. The
  per-session `Service` node is therefore emitted **twice, from one builder**
  (`src/config/serviceNode.ts`): the build writes it into booking pages so a
  non-JS crawler can read the offer, and `<ServiceJsonLd>` **replaces** that
  node on mount so readers get live data rather than a snapshot. It replaces
  rather than appends because two `AggregateOffer`s for one `Service` with
  different prices is a contradiction a search engine cannot resolve. Do not
  reinstate Helmet here (it appends and cannot take over the build's tag), and
  do not delete the component (that would freeze the figure at deploy time for
  everyone). The two site-wide nodes are static in `index.html`.
- One file per route, written as `en/take.html`. GitHub Pages resolves the
  extensionless `/en/take` to it and serves it directly, so the sitemap URL is
  never a redirect. The directory form (`en/take/index.html`) was dropped
  because it is only reachable via a 301 from the canonical URL — measured on
  the #49 deploy, see issue #48. Consequence: there is no `/en/take/`, so
  `langPath()` must never emit a trailing slash.
- The site-wide JSON-LD is emitted per language: `scripts/static-site/jsonLd.ts`
  injects the English nodes into `index.html`, and `setJsonLd` in `render.ts`
  rewrites them in Russian for the `/ru` files. The EN output stays
  byte-identical to `index.html`. `jobTitle` differs between languages **by
  intent, not translation** — see the comment on `JOB_TITLE` in
  `src/config/identity.ts` before touching it.

### Guards and tests
Several tests exist to stop a specific mistake recurring rather than to check
a feature — sitemap tokens, draft copy, image weight, terminology, bundle
splitting. Four of them were once wrong in the same way: they asserted on an
artifact's presence rather than on behaviour, so they passed when the guarded
thing stopped existing. **Read `docs/writing-guards.md` before adding or
editing one.** The short version: make a guard fail before trusting it, and
"not found" is not a pass.

### Supabase Integration
- Client initialized in `src/integrations/supabase/client.ts`
- Auto-generated TypeScript types in `src/integrations/supabase/types.ts` — regenerate with `supabase gen types` after schema changes
- All data fetching via custom hooks in `src/hooks/` (React Query)
- Edge function at `supabase/functions/process-booking/` handles booking creation/cancellation, Jitsi JaaS video link generation, and email notifications
- DB migrations in `supabase/migrations/` (incremental SQL files)

### Database Tables
- `session_types` — Configurable therapy offerings (bilingual name/description, pricing, notification emails)
- `availability_rules` — Weekly recurring availability (day_of_week, time range, buffer_minutes)
- `availability_overrides` — Date-specific exceptions
- `bookings` — Client bookings (linked to session_type, status: confirmed/cancelled/completed)
- `profiles` / `user_roles` — Admin auth; roles checked via `has_role()` RPC function

### Key Architectural Patterns
- **RLS**: All tables have Row Level Security. Only admins can write availability/session types; bookings are publicly creatable.
- **Booking flow**: Multi-step widget (`src/components/booking/BookingWidget.tsx`) — session type → date/time → client details — calls `process-booking` Edge Function.
- **Admin dashboard** (`src/pages/AdminDashboard.tsx`): Tabbed UI using components in `src/components/admin/`.

### PostHog Analytics
- Initialized in `src/main.tsx` with EU host (`eu.i.posthog.com`). `siteConfig`
  sets `maskAllInputs: true` and pins `disable_session_recording: true`.
  **`respect_dnt` is not set** — this line used to claim it was. `siteConfig`
  also sets no `persistence`, so PostHog stores an identifier in a cookie and
  in localStorage on the main pages; `/take/*` uses `persistence: "memory"`
  and stores nothing. Verified in a browser, and described in the privacy
  notice — if any of this changes, `src/content/privacy.ts` changes with it
  (`privacyNotice.test.ts` fails otherwise).
- The client is the **slim** build, imported from `src/lib/posthog.ts`; ESLint
  rejects `import ... from "posthog-js"`, because that entry bundles every
  PostHog product (~390 KB). Features are opted in via `__extensionClasses` in
  `src/config/analytics.ts` — `AnalyticsExtensions` only. Replay and surveys
  are not in the bundle, so enabling them in the PostHog UI does nothing
  (verified: with the pin removed and replay on remotely, no recorder loads).
  Adding a product means adding its extension bundle there.
- All tracking functions exported from `src/hooks/useBookingAnalytics.ts` — use these, don't call `posthog.capture` directly
- 8 funnel events defined in `FUNNEL_STEPS` constant; booking form inputs carry `data-ph-no-capture`
- PostHog key set via `VITE_PUBLIC_POSTHOG_KEY` / `VITE_PUBLIC_POSTHOG_HOST` env vars

### Styling
- Custom design tokens in `src/index.css` (HSL CSS variables: sage, cream, terracotta, warm-gray)
- Custom fonts: Cormorant Garamond (display), Lora (body)
- Custom utility classes: `card-organic`, `btn-primary`, `container-narrow`
- Path alias: `@/*` → `src/*`
