# Scope, dependencies and external costs

## Core scope

Core deliverables are the eight portfolio sections, Persian/English routing, RTL/LTR, design system, command palette, structured content, projects and case studies, interactive resume, MDX blog, SEO, contact form, privacy-aware analytics, source-cited AI assistant, semantic search, GitHub public integration, LinkedIn profile link, WCAG 2.2 AA work, tests, security hardening and production deployment.

## Optional enhancements

- WebGL 3D hero: only if device and Core Web Vitals measurements remain within budget; otherwise keep the CSS/static visual.
- PWA installation and offline cache: included only if the final service-worker behavior does not harm navigation or freshness.
- Cross-device AI conversation history: optional because it requires user identity/storage and a clear retention policy. Browser-local history is the default.
- Remote cache handler: unnecessary unless Vercel deployment scale or cache-sharing needs justify its operational cost.
- Private GitHub data: not required; public repositories and releases work without a token within GitHub's unauthenticated rate limit.

## External services and cost drivers

| Service | Purpose | Cost note |
|---|---|---|
| Vercel | Hosting, CDN, Preview Deployments | Free/Hobby limits may be sufficient for an initial portfolio; production usage, team features and higher bandwidth/build quotas may require a paid plan. |
| Supabase | PostgreSQL, RLS, pgvector and contact messages | Free tier can support development; storage, database size, egress, backups and production uptime may require a paid tier. |
| OpenAI API | Chat generation and embeddings | Usage-based. Chat and embedding calls incur separate token charges; set model, output-token and monthly spend limits. |
| Email provider (planned Resend) | Contact-message notifications | Free quota may be sufficient initially; verified sender domain and paid volume may be required as usage grows. |
| Upstash Redis | Shared rate limiting across serverless instances | Free quota may cover low traffic; higher request volume requires paid usage. |
| GitHub API | Public repositories, releases and commits | Public unauthenticated API is free but rate-limited; optional token raises limits subject to GitHub policy. |
| GitHub Actions | CI workflows | Public repositories generally have generous free usage; private repository minutes/storage depend on account plan. |
| Fonts / Next.js / Tailwind / Motion / Shadcn / Zod | Frontend libraries and fonts | Open-source packages; no per-request license fee under their published licenses. |
| Three.js / R3F | Optional WebGL scene | No hosted service fee; adds bundle, GPU and battery cost, so it remains lazy and conditional. |

No external service is activated without the user's credentials and explicit configuration. Secrets are not included in ZIPs.

## Service choices

- Supabase is the planned database/vector store.
- Resend is the planned email adapter, but the mail interface should remain provider-agnostic.
- OpenAI is the initial AI provider behind Vercel AI SDK; provider adapters keep future migration possible.
- Upstash is the planned distributed rate-limit backend. A local development fallback may be used, but not as the production multi-instance limiter.
- Vercel Web Analytics/Speed Insights or an equivalent privacy-reviewed option will be selected in Phase 03 after reviewing current plan limits and consent requirements.

## Planned later-phase package baseline

Versions are rechecked at the start of the phase and pinned exactly in that phase's `package.json` and README. Current planning snapshot:

- Vercel AI SDK: `ai@7.0.187` (Phase 04)
- Three.js: `three@0.187.0` and React Three Fiber: `@react-three/fiber@9.8.2` (Phase 05, only if the performance gate passes)
- next-intl: `4.16.2` (already included in Phase 01)

The later-phase dependency list is not installed in Phase 01 unless it is required by the foundation.
