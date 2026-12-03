# Design System

## Brand direction

- Graphite-first, editorial, minimal and futuristic.
- Restrained red accent (`#E5484D` in dark theme); no accent-color picker.
- Dark and light modes share semantic token names.
- Inter Variable for English and Latin labels; Vazirmatn Variable for Persian.

## Token groups

- Color: background, foreground, surface, raised surface, muted, border, accent, destructive and ring.
- Radius: 1rem, 1.5rem and 2rem semantic tiers.
- Typography: display, heading, body, caption and mono-label roles.
- Elevation: one restrained semantic shadow; avoid layered heavy shadows.
- Spacing: Tailwind spacing scale with consistent section gutters and max-width.

## Reusable primitives

Button, Badge, Card, Input, Textarea, Dialog, EmptyState, Skeleton and StatusState. Sonner provides toast notifications. New primitives must use semantic tokens and visible focus states.

## State design

Every data-driven component must define loading, empty, error and success behavior. Empty states are the expected state until owner-approved content exists.

## Motion

- Prefer opacity and transform; avoid layout-affecting animation.
- Use short transitions for controls and restrained reveal motion for sections.
- Respect `prefers-reduced-motion` in CSS and Motion components.
- No motion is required to understand content or complete an action.

## Accessibility

- Semantic HTML and correct heading order.
- Keyboard access and visible focus for every control.
- Screen-reader labels for icon-only buttons.
- WCAG 2.2 AA contrast target in both themes.
- Dialog focus trap and Escape behavior through Radix primitives.
- RTL/LTR through logical CSS properties and root `dir`.
