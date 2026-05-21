---
name: drivxis-visual-system
description: Preserve and extend the DRIVXIS football video analysis visual system. Use when working on DRIVXIS UI/UX, landing pages, dashboards, auth screens, video upload flows, tactical pitch visuals, dark industrial styling, typography scale, layout polish, responsive design, or any request to keep new screens consistent with the current black/orange Figma Make-inspired interface.
---

# DRIVXIS Visual System

Use this skill to keep future UI work consistent with the style applied during the Figma Make migration.

## Design Direction

- Keep the product direct, technical, competitive, and high-performance.
- Design for coaches, analysts, and academy staff who need dense, scannable football video intelligence.
- Preserve the dark industrial identity: black field, orange tactical lines, sharp geometry, subtle grid, restrained glow.
- Avoid generic startup UI: no purple/blue gradients, no soft rounded SaaS cards, no decorative icon clutter, no oversized hero type everywhere.

## Core Tokens

- Background: `#080808` primary, `#0b0b0b` panels, `#10100f` raised surfaces.
- Accent: `#ff6b2b`; hover accent: `#ff8c4a`.
- Text: `#f2f0ee`; muted text uses white at `0.28-0.48` opacity.
- Borders: orange at `0.10-0.18` opacity for structure, `0.30-0.42` only for active/focus.
- Radius: keep tight, usually `2px`; do not introduce pill-heavy UI unless it is a status chip.
- Fonts: `Orbitron` for display, numeric, and tactical labels; `Inter` for readable body/UI labels.

## Typography

- Keep the landing expressive but not huge: display headings should feel closer to the Make export than poster-scale.
- Use `Orbitron` for uppercase headings with controlled letter spacing around `0.04em`.
- Body copy should stay readable, usually `0.82rem-1rem`, line-height `1.65-1.8`.
- Dashboard/app UI should use smaller fixed sizes, not giant fluid marketing sizes.
- Use tabular, compact numeric presentation for stats and progress bars.

## Layout

- Keep the global tactical grid visible across the full viewport width and full page height.
- Content can use a centered container, but background texture should not visibly stop on wide monitors.
- Prefer strong horizontal bands, thin dividers, asymmetric two-column sections, and dense dashboard panels.
- Do not over-card the page. Use borders, spacing, and grid lines as the main structure.
- Header logo should remain proportional and restrained; it must not dominate navigation.
- Footer should use the DRIVXIS logo image, not plain text.

## Landing Patterns

- Hero: centered DRIVXIS wordmark, small system badge, one primary CTA and one secondary CTA.
- Metrics band: full-width technical band with thin vertical dividers.
- Process: compact four-step tactical workflow, with icon boxes acceptable only here.
- Capabilities: two-column panel grid with low-opacity numeric indices.
- Technical indicators: desktop should be a two-column stat layout with long bars, compact labels, and right-aligned values.
- CTA: no person/user icon; use subtle light behind title and include an arrow in the CTA button.
- Testimonials: no eye icons or decorative icons; let quote, name, and role carry the section.

## Tactical Pitch Visual

- Match the reference style: black/dim field, orange linework, thin borders, small player circles, tactical position labels.
- Avoid blue-tinted field backgrounds or chunky pitch visuals on the landing page.
- Include subtle field measurements when useful, e.g. small orange labels.
- Use orange players for the primary team and gray/white low-opacity players for the opponent.
- Heatmap glows should be absent or very restrained in the landing tactical section.

## Dashboard Patterns

- Preserve real app behavior: do not bypass `requireUser()`, Prisma, auth, or upload APIs on production routes.
- Use `/dashboard/demo` only as a no-auth visual preview with static data.
- Keep dashboard panels compact and data-dense: top command band, analysis stage, side match panel, stat strip, charts, recent videos.
- Use `recharts` only inside client components; keep server pages responsible for auth and data fetching.
- Statuses should be small bordered chips, not large badges.

## Interaction And Accessibility

- Preserve visible focus rings using orange at low opacity.
- Use hover/active transforms sparingly: `translateY(-1px)` and quick transitions.
- Respect reduced motion by disabling animations in `prefers-reduced-motion`.
- Keep text readable on dark backgrounds; avoid muted text below practical contrast in body copy.

## Before Finishing UI Work

- Check desktop wide layout, especially 27-inch monitors, for background/grid continuity.
- Check mobile header and logo size; the logo should not consume the first viewport.
- Run `npm run typecheck`, `npm test`, and `npm run build` after meaningful UI changes.
- If changing authenticated pages, verify the corresponding demo route still helps preview UI without database setup.
