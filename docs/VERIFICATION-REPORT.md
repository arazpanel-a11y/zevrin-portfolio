# Phase 01 Verification Report

Date: 2026-12-03

## Runtime and deployment findings

- Vercel remote build used Node.js `26.13.1` and pnpm `12.25.1`.
- Dependency installation completed after explicitly allowing build scripts only for `@parcel/watcher@2.6.0` and `@swc/core@1.16.22`.
- Next.js `16.5.0` was detected by Vercel; this is the stable release published on 2026-12-02.
- The first lint run identified two `react-hooks/set-state-in-effect` violations in the Command Palette and Theme Toggle. Both components now use a shared `useSyncExternalStore`-based mount hook instead of synchronous state updates in effects.

## Checks completed in the artifact environment

- JSON validation: passed (13 JSON files).
- Persian/English message-key parity: passed (86 matching keys).
- TypeScript/TSX syntax transpilation: passed (47 source files, zero syntax diagnostics).
- `package.json` metadata and exact pnpm version: checked.
- ZIP archive integrity: checked after packaging.

## Build-failure remediation included in the latest source revision

- Added `setRequestLocale` at each localized page and the public-site layout boundary, and passed the validated locale explicitly to translated Server Components.
- Passed the validated locale explicitly through the Home and Hero components instead of reading it from request context inside the component tree.
- Changed the localized not-found view to use the existing client-side message provider.
- Enabled `partialPrefetching: true` alongside `cacheComponents: true` to remove the Next.js configuration warning.
- These are source-level corrections for the reported `/fa/about` prerender failure; they are not represented as a successful production build until the updated commit passes the remote build.

## Checks not claimed as passed

- Full ESLint run after the mount-hook correction.
- Dependency-backed TypeScript typecheck.
- Next.js/Turbopack production build.
- Browser, E2E, axe and Lighthouse tests.

The artifact runtime has Node.js `22.16.0`, no project dependencies, and cannot resolve `registry.npmjs.org`; therefore a complete dependency installation and production build cannot be executed here. The next Vercel deployment must confirm lint, typecheck and production build. Do not mark Phase 01 as build-verified until those remote checks pass.

## CI automation added

A GitHub Actions workflow now provisions the pinned Node.js 26.13.1 LTS and pnpm 12.25.1 toolchain, generates a temporary lockfile only when absent, installs dependencies, then runs lint, TypeScript, locale/JSON checks and a production Turbopack build without writing to the repository. The workflow is the authoritative dependency-backed verification path because this artifact runtime has no npm registry network access.
