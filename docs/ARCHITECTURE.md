# Architecture

## Runtime shape

Browser → Vercel CDN → Next.js App Router → Server Components / small Client Components → Route Handlers → Supabase, OpenAI, GitHub or email providers.

## Boundaries

- Presentation: `src/components` and Tailwind tokens.
- Routing: `src/app` and `src/proxy.ts`.
- Localization: `src/i18n` and `src/messages`.
- Content: `src/content/data`, `src/content/blog` and Zod schemas.
- Application integrations: `src/lib` and `src/app/api` (added in later phases).
- Persistence: Supabase with RLS and append-only migrations (later phases).

## Rendering strategy

- Server Components are the default.
- Client Components are limited to navigation, theme, command palette and motion interactions.
- Public static content can use Cache Components and explicit `use cache` scopes.
- Never share-cache cookies, user data, contact messages or AI conversations.
- Next.js 16 uses the `proxy.ts` convention; next-intl performs locale negotiation there.
- Turbopack is explicitly selected in development and build scripts.

## Future AI architecture

Published profile/project/resume/MDX content → schema validation → ingestion/chunking → embedding generation → Supabase pgvector + text search → retrieval → Vercel AI SDK provider → streamed answer with citations.

The ingestion pipeline runs on content changes or an explicit admin/deploy task, not on every page request.
