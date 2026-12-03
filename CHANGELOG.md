# Changelog

## 0.1.0 — Phase 01 Foundation

- Added Next.js App Router foundation with localized `/fa` and `/en` routes.
- Added next-intl locale negotiation, locale cookie and typed message configuration.
- Added dark/light theme, shared design tokens, responsive shell and reusable UI primitives.
- Added keyboard-accessible Command Palette (`Ctrl/Cmd + K`).
- Added localized Home page and honest placeholders for future sections.
- Added Zod schemas and externalized JSON content collections.
- Added Cache Components configuration and initial SEO metadata, robots and sitemap foundations.
- Added contributor/AI-agent guidance and project architecture documentation.
- Dependency installation and production build remain pending because the artifact environment could not resolve the npm registry.


## 2026-12-03 — Build stabilization

- Added a shared `useIsMounted` hook based on `useSyncExternalStore` to avoid synchronous state updates inside React effects during hydration.
- Updated both Command Palette and Theme Toggle to use the shared hook.
- Aligned the Node.js engine and environment check with the Node.js 26.13.1 LTS runtime reported by Vercel.
- Added a narrow pnpm `allowBuilds` policy for `@parcel/watcher` and `@swc/core`; no blanket build-script approval.
- Re-ran JSON, locale parity and TS/TSX syntax checks. Full lint, typecheck and production build remain pending a fresh remote deployment.


## 2026-12-03 — CI and locale polish

- Added a GitHub Actions quality gate using Node.js 26.13.1 LTS and pnpm 12.25.1.
- Added automatic initial pnpm lockfile generation and commit on `main`; subsequent installs are frozen.
- CI now runs the repository check pipeline and a production Turbopack build.
- Locale switching now preserves both query strings and URL hash fragments.
- Command Palette theme state now matches the Theme Toggle hydration fallback.


## CI workflow correction — 2026-12-03

- Removed repository write permissions and CI-originated commits.
- Prevented CI from pushing a lockfile commit that could cancel or recursively trigger its own workflow.
- Kept lockfile generation inside the current run only when no reviewed lockfile is present.
- CI now installs dependencies, runs the quality checks, and builds without modifying the repository.


## 2026-12-03 — Locale prerender stabilization

- Added a shared route-locale resolver that validates the locale and calls `setRequestLocale` at each localized page and site-layout boundary before translated Server Components render.
- Removed request-context `getLocale()` calls from the Home content tree; the validated locale is now passed explicitly to Home and Hero.
- Moved the localized not-found UI to the existing client message provider to avoid an unscoped server translation lookup in the not-found boundary.
- Enabled Next.js `partialPrefetching` alongside `cacheComponents`, as required for the current Cache Components configuration.
- Re-ran JSON validation, locale-message parity and TypeScript/TSX syntax checks. A dependency-backed production build is still required to confirm the Vercel result.
