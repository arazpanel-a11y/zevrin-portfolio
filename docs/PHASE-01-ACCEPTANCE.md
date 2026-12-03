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

## Verification

- [x] JSON files parse
- [x] TypeScript/TSX syntax transpilation check (46 files)
- [x] ZIP archive integrity check
- [ ] Dependency installation — blocked by DNS/network restrictions in artifact environment
- [ ] Full TypeScript typecheck — requires installed project dependencies
- [ ] ESLint after the shared hydration-hook correction — requires installed project dependencies and a fresh Vercel run
- [ ] Next.js production build — requires installed project dependencies
- [ ] Browser E2E and Lighthouse — scheduled for Phase 05

Do not mark Phase 01 as build-verified until the pending commands pass in an environment that can access the npm registry.
