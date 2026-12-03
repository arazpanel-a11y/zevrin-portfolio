# Performance Budget

These are acceptance targets, not measured results. Record actual production measurements in Phase 05.

| Metric | Target |
|---|---:|
| Initial route JavaScript (compressed) | ≤ 170 KB |
| Initial route CSS (compressed) | ≤ 80 KB |
| Self-hosted font payload per language | ≤ 180 KB after subset/weight optimization |
| Hero poster/primary image | ≤ 200 KB (AVIF/WebP where appropriate) |
| Largest Contentful Paint | ≤ 2.5 s (75th percentile target) |
| Interaction to Next Paint | ≤ 200 ms (75th percentile target) |
| Cumulative Layout Shift | ≤ 0.1 |
| Lighthouse mobile Performance | ≥ 90 target; report actual result |
| Lighthouse Accessibility | ≥ 95 target; WCAG 2.2 AA is the acceptance standard |

## 3D guardrails

- No WebGL library in the initial route bundle.
- Load R3F/Three.js only through a dynamic client boundary after the hero enters view or the browser is idle.
- Skip the scene when `prefers-reduced-motion`, Save-Data, low device capability or a measured frame-rate threshold indicates it is unsuitable.
- Always render a CSS/static poster fallback first.
- Do not use 3D for content, navigation or essential meaning.
