# AGENTS.md — ZEVRIN Portfolio

## Project intent

Build ZEVRIN as a high-quality, bilingual personal portfolio and digital platform. Preserve a dark-first graphite visual direction with a restrained red accent and a fully supported light theme. Do not add a user-facing accent-color picker.

## Non-negotiable content integrity

- Never invent personal facts, job titles, employers, dates, degrees, certificates, skills, projects, project outcomes, client names, endorsements, testimonials, traffic, revenue, metrics or GitHub activity.
- Empty content arrays and explicit empty states are intentional until verified information is provided.
- Do not turn sample/demo content into real profile content. Any fixtures must be labelled `DEMO` and must never be published by default.
- Do not scrape LinkedIn or use unofficial LinkedIn APIs.

## Technology rules

- Next.js 16.5.0, App Router, React Server Components, React 19.3.1.
- Node.js 26 LTS and pnpm 12.25.1.
- Use Turbopack for `dev` and `build`.
- Use `src/proxy.ts` (Next.js 16 Proxy convention), not the deprecated `middleware.ts` convention.
- Use next-intl for `/fa` and `/en`; Persian is RTL and default, English is LTR.
- Use TypeScript strict mode and Zod at content/API boundaries.
- Use Tailwind CSS v4 and Shadcn-compatible reusable primitives.
- Prefer Server Components. Add `"use client"` only for actual browser interaction.
- Keep OpenAI, Supabase service role, email and rate-limit secrets server-only.
- Keep Three.js/R3F out of the initial route bundle. Load 3D lazily and retain a static fallback.

## Design rules

- Dark-first graphite surfaces, restrained red accent, quiet borders and editorial typography.
- Self-host Inter and Vazirmatn variable fonts.
- No black/orange palette, no random accent selector and no unnecessary decorative gradients.
- Respect `prefers-reduced-motion`; every animation must have a reduced-motion path.
- Maintain WCAG 2.2 AA contrast and visible keyboard focus.
- Every interactive element needs a keyboard-accessible name and state.
- Preserve responsive behavior and RTL/LTR logical properties.

## Code organization

- `src/app`: routing, layouts, metadata and route handlers.
- `src/components`: reusable visual components, grouped by domain.
- `src/content/data`: structured content, never embedded in page components.
- `src/content/schemas`: Zod schemas for all content entities.
- `src/messages`: locale messages. Keep `fa.json` and `en.json` keys aligned.
- `src/i18n`: next-intl routing, navigation and request configuration.
- `src/lib`: pure utilities and server-only integrations.
- `supabase/migrations`: append-only SQL migrations in later phases.

## Implementation rules

- Do not introduce a dependency without a concrete requirement. Pin exact versions.
- Do not use `any` unless there is a documented boundary reason.
- Do not put secret-bearing code in Client Components.
- Never cache user-specific data in a shared public cache.
- Use `use cache` only for public, non-sensitive data and define a cache lifetime/tag.
- Keep URL state shareable for project filters and search when those features arrive.
- Every route needs a loading, error and empty state where relevant.
- Use semantic HTML; avoid clickable `div` elements.
- Use localized formatting through `Intl`, not hard-coded separators or date strings.
- Do not add fake analytics or placeholder metrics.

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

After dependencies are installed, commit `pnpm-lock.yaml` and use `pnpm install --frozen-lockfile` in CI.

## Phase delivery

The project has exactly five delivery phases. Each phase must ship a complete ZIP containing the full source up to that phase, README, CHANGELOG, `.env.example`, exact direct dependency versions, tests/report available at that stage, and no `node_modules`, secrets or real API credentials.
