# ZEVRIN Personal Portfolio — Phase 01

A bilingual Persian/English portfolio foundation built with the current stable Next.js line, App Router, React Server Components, Turbopack, Tailwind CSS v4 and next-intl. Version snapshot: 2026-12-03.

## Phase 01 status

This package contains the Phase 01 source foundation, design system, localized route shell, Home page, command palette, theme system, Zod content schemas, accessibility foundations and project documentation.

**Build verification note:** the artifact-building environment had no DNS/network access to `registry.npmjs.org`. Dependencies could not be installed here, so a real Next.js production build and dependency-backed TypeScript check could not be executed. The source files were syntax-checked, JSON/configuration files were validated, and this limitation is recorded rather than claiming an unrun build passed. Run the commands below in an internet-enabled environment; generate and commit `pnpm-lock.yaml` before production or CI use.

## Requirements

- Node.js `26.13.1` LTS baseline (26.x; Vercel runtime observed: 26.13.1)
- pnpm `12.25.1`
- Git

The project pins direct dependency versions exactly in `package.json` (no `^` or `~` ranges).

### Exact direct dependency versions

| Package | Version |
|---|---:|
| `next` | `16.5.0` |
| `react` / `react-dom` | `19.3.1` |
| `next-intl` | `4.16.2` |
| `tailwindcss` | `4.3.5` |
| `@tailwindcss/postcss` | `4.3.5` |
| `motion` | `14.14.0` |
| `next-themes` | `0.4.6` |
| `@radix-ui/react-dialog` | `1.3.1` |
| `cmdk` | `1.1.1` |
| `lucide-react` | `1.86.0` |
| `sonner` | `2.0.8` |
| `zod` | `4.6.7` |
| `class-variance-authority` | `0.7.1` |
| `clsx` | `2.1.1` |
| `tailwind-merge` | `3.7.3` |
| `@fontsource-variable/inter` | `5.3.0` |
| `@fontsource-variable/vazirmatn` | `5.3.0` |
| `typescript` | `6.0.2` |
| `eslint` | `10.16.0` |
| `eslint-config-next` | `16.5.0` |
| `shadcn` | `4.23.1` |
| `@types/node` | `26.6.11` |
| `@types/react` | `19.3.3` |
| `@types/react-dom` | `19.3.0` |
| `postcss` | `8.5.6` |

## Install and run

```bash
npm install --global pnpm@12.25.1
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The root route negotiates the locale and redirects to `/fa` or `/en` based on the saved locale/browser language; Persian is the fallback.

## Quality commands

```bash
pnpm check:env
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

If `pnpm-lock.yaml` is not present, GitHub Actions generates a temporary lockfile for that run and installs from it. CI is read-only and never pushes commits to `main`. For reproducible local and Vercel installs, generate and commit the lockfile from the project root with `pnpm install --lockfile-only --no-frozen-lockfile`, then commit `pnpm-lock.yaml`.

## Phase 01 features

- Next.js 16.5.0 App Router and React 19.3.1
- React Server Components by default
- Turbopack for development and production build; Next.js segment-aware partial prefetching is handled by the App Router
- Cache Components enabled; public cached data must be explicitly opted in with `use cache`
- `proxy.ts` + next-intl locale routing
- `/fa` and `/en` locale routes with browser negotiation and locale cookie
- Type-safe translation messages
- RTL/LTR document direction and localized date/number/time helpers
- Self-hosted Inter and Vazirmatn variable fonts via Fontsource packages
- Dark/Light theme with system-aware theme provider
- Shadcn-compatible component configuration and reusable UI primitives
- Command Palette (`Ctrl+K` / `Cmd+K`) for navigation, theme and locale actions
- Motion component that respects `prefers-reduced-motion`
- Loading, Empty, Error, Success and Toast foundations
- Responsive Home page and honest empty states
- Zod schemas and separate JSON data files for all planned content entities
- Basic metadata, robots and sitemap foundation
- Zod validation for the public site URL environment variable
- No fabricated biography, work history, education, skills, projects, endorsements or metrics

## Routes

| Route | Phase 01 state |
|---|---|
| `/fa`, `/en` | Implemented Home foundation |
| `/fa/about`, `/en/about` | Honest placeholder |
| `/fa/projects`, `/en/projects` | Honest placeholder |
| `/fa/skills`, `/en/skills` | Honest placeholder |
| `/fa/resume`, `/en/resume` | Honest placeholder |
| `/fa/blog`, `/en/blog` | Honest placeholder |
| `/fa/assistant`, `/en/assistant` | Honest placeholder |
| `/fa/contact`, `/en/contact` | Honest placeholder |

## Content editing

Structured content lives in `src/content/data/` and is validated by `src/content/schemas/`. Add only verified facts supplied or approved by the site owner. The empty arrays are intentional. Resume PDFs belong in `public/resume/` after the real files are provided.

Persian and English UI messages live in `src/messages/fa.json` and `src/messages/en.json`. Blog MDX directories are prepared under `src/content/blog/fa/` and `src/content/blog/en/` for Phase 03.

## Environment

Copy `.env.example` to `.env.local`. Phase 01 only needs `NEXT_PUBLIC_SITE_URL`; the remaining variables are placeholders for later phases. Never expose server-only keys through `NEXT_PUBLIC_` variables.

## Architecture and standards

- `AGENTS.md`: rules for AI coding agents and contributors
- `docs/ROADMAP.md`: five-phase delivery plan
- `docs/ARCHITECTURE.md`: application boundaries and rendering strategy
- `docs/CONTENT-MODEL.md`: content model and truthfulness rules
- `docs/PERFORMANCE-BUDGET.md`: performance budgets and 3D guardrails
- `docs/VERIFICATION-REPORT.md`: checks completed and environment blockers
- `.github/workflows/quality.yml`: read-only lockfile preparation, lint, typecheck and production build gate
- `docs/PHASE-01-ACCEPTANCE.md`: acceptance checklist and verification status

## Deployment

Vercel deployment is finalized in Phase 05. Do not expose this Phase 01 placeholder content to search engines as a completed portfolio. The localized layout currently sets `noindex` until the real content and advanced SEO work are completed.
