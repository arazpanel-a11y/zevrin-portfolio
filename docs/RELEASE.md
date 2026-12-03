# ZEVRIN Production Release

## Required Vercel environment variables
- `NEXT_PUBLIC_SITE_URL`: final production origin, without a trailing slash.
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only)
- `OPENAI_API_KEY` (server only)
- `OPENAI_MODEL` (optional)

## Supabase
Run the SQL migration and seed in `supabase/` before enabling contact persistence and dynamic content.

## Vercel Firewall
Create rate-limit rules for `/api/ai` and `/api/contact`. Begin with Log mode, inspect traffic, then apply 429 enforcement.

## Verification
Check `/fa`, `/en`, both contact and assistant routes, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, and `/opengraph-image`.
Test keyboard navigation, focus visibility, mobile layouts, reduced motion, theme switching, and both text directions.
