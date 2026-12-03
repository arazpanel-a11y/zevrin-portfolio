# Phase 01 Acceptance

## Implemented in source

- [x] Next.js App Router source structure and Turbopack scripts
- [x] next-intl routing for `/fa` and `/en`
- [x] `proxy.ts` locale negotiation and locale cookie configuration
- [x] RTL/LTR root direction and localized formatting helpers
- [x] Theme provider and dark/light design tokens
- [x] Inter and Vazirmatn variable font packages configured for self-hosted delivery
- [x] Reusable Button, EmptyState, Skeleton and StatusState primitives
- [x] Toast provider
- [x] Command Palette keyboard shortcut and base commands
- [x] Responsive Home page and route placeholders
- [x] Reduced-motion-aware reveal component
- [x] Zod schemas, external JSON content collections and public environment validation
- [x] Metadata, robots and sitemap foundations
- [x] AGENTS, README, CHANGELOG and architecture docs
- [x] GitHub Actions quality gate with pinned Node/pnpm and lockfile generation
- [x] Per-route next-intl locale registration for Cache Components and Partial Prefetching

## Verification

- [x] JSON files parse
- [x] TypeScript/TSX syntax transpilation check (47 files)
- [x] ZIP archive integrity check
- [ ] Dependency installation — delegated to GitHub Actions because the artifact environment cannot resolve the npm registry
- [ ] Full TypeScript typecheck — requires installed project dependencies
- [ ] ESLint after the shared hydration-hook correction — runs in GitHub Actions and Vercel
- [ ] Next.js production build — runs in GitHub Actions and Vercel
- [ ] Browser E2E and Lighthouse — scheduled for Phase 05

Do not mark Phase 01 as build-verified until the pending commands pass in an environment that can access the npm registry.
