# ZEVRIN — Five-Phase Delivery Roadmap

## Phase 01 — Platform Foundation & Design System

- Current stable Next.js, React, Node LTS and pnpm; exact direct dependency pins.
- App Router, React Server Components, Turbopack, Cache Components and segment-aware navigation.
- next-intl, `/fa` and `/en`, locale detection, locale cookie, type-safe messages and locale formatting.
- Design tokens, dark/light themes, self-hosted fonts, reusable Shadcn-compatible components.
- Loading, empty, error, success, skeleton and toast states.
- Motion rules and reduced-motion behavior.
- Responsive Home and localized route placeholders.
- Base Command Palette for navigation, theme, language, resume route and contact route.
- Zod content schemas and JSON content collections.
- `AGENTS.md`, architecture docs and baseline metadata.

Acceptance: install, typecheck, lint and production build pass; locale/theme/command interactions work; no personal facts are fabricated; mobile, RTL and LTR are verified.

## Phase 02 — Portfolio, Projects & Interactive Resume

- Profile, experience, education, skills, projects, case studies, social links and resume records.
- Zod validation for all structured data.
- Project directory with multi-filter, search, sort, Grid/List, URL state and shareable filters.
- Dedicated SEO-friendly case-study routes, image galleries, related projects and quick-preview dialog.
- Interactive resume timeline, filters, related work, printable view and Persian/English PDF downloads.
- Extend Command Palette to search project content.

Acceptance: every published project has a unique route; filters survive refresh and are shareable; PDFs are real owner-supplied files; no invented metrics or claims.

## Phase 03 — Editorial, SEO, Contact & Analytics

- Persian/English MDX blog, translation groups, draft/preview, TOC, read time, syntax highlighting, copy code, tags, categories, related articles and RSS.
- Per-route metadata, canonical, hreflang, dynamic OG, robots, sitemap index when justified, Person/WebSite/Article/Breadcrumb/CreativeWork/SoftwareApplication structured data.
- Supabase migrations, RLS, secure contact form, validation, honeypot, rate limiting, consent and privacy policy.
- Transactional email notification provider.
- Privacy-aware analytics with opt-out, custom events and truthful empty states.
- Extend Command Palette to search published articles.

Acceptance: translated article pairs cross-link correctly; metadata/schema tests pass; contact writes only through a protected server route; email delivery is verified; analytics contain no fabricated data.

## Phase 04 — AI, RAG, Semantic Search & GitHub

- Vercel AI SDK 7 with provider adapter abstraction and OpenAI as the first configured provider.
- Streaming chat, language selection/detection, stop, regenerate, copy, feedback and browser-local conversation history.
- Content ingestion/chunking, embeddings, Supabase pgvector, hybrid lexical/vector retrieval and source citations.
- Explicit no-answer behavior when trusted evidence is missing.
- GitHub server-side API for selected repositories, releases, languages and commit links, with cache and graceful fallback.
- LinkedIn as a verified external profile link only.
- Abuse protection, token budgets, rate limits and prompt/data boundaries.

Acceptance: each factual answer cites retrieved public site content; unsupported claims are refused; secrets remain server-side; GitHub outages do not break pages.

## Phase 05 — Quality, Security, PWA & Production

- Unit, component, integration and Playwright E2E tests; axe accessibility checks.
- RTL/LTR, locale, theme, responsive, metadata, form, AI, 404 and error-boundary tests.
- CSP, security headers, environment validation, dependency audit and Dependabot or Renovate.
- GitHub Actions for lint, typecheck, tests and build; PR preview deployments.
- Backup and migration runbook for Supabase.
- Manifest, icons, installability and a limited offline experience; never cache AI/private content.
- Lazy Three.js/R3F scene only if performance budget is maintained; static fallback otherwise.
- Bundle analysis, Lighthouse and field Core Web Vitals review; Vercel deployment and domain verification.

Acceptance: CI passes, no critical/high security issue remains unresolved, WCAG 2.2 AA checks are documented, production build works, and the live domain is tested.
