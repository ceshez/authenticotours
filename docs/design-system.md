# Design System

## How Codex should use this file
- Use this as the source of truth for visual tokens and UI behavior rules.
- Implement tokens first, then apply component rules from this document.
- Keep this file focused on reusable system decisions, not page-specific layout plans.

## Color Palette
| Token | Hex | Name | Usage |
| --- | --- | --- | --- |
| `--color-primary` | `#295D4F` | Canopy Green | Primary actions, active states, key trust moments |
| `--color-secondary` | `#2F5E69` | Pacific Slate | Secondary actions, supportive highlights, section accents |
| `--color-accent` | `#C96F4F` | Sunset Clay | Price highlights, small attention cues, limited emphasis |
| `--color-bg-main` | `#F7F4EC` | Warm Ivory | Default page background |
| `--color-bg-secondary` | `#EEF3EE` | Mist Palm | Alternating section backgrounds |
| `--color-bg-card` | `#FFFFFF` | White Sand | Cards, forms, raised surfaces |
| `--color-text-primary` | `#1E2A26` | Deep Jungle Ink | Headings and core body text |
| `--color-text-secondary` | `#5E6A63` | Weathered Leaf | Metadata, helper text, secondary copy |
| `--color-border-light` | `#D7DED5` | Light Border | Standard borders and field outlines |
| `--color-border-strong` | `#C5CEC7` | Strong Border | Sticky nav separators, selected surfaces |
| `--color-success` | `#2F7A59` | Success | Confirmed actions and positive states |
| `--color-warning` | `#B78743` | Warning | Pending or caution states |
| `--color-error` | `#B6534E` | Error | Validation and failure states |

Color usage limits:
- Keep accent usage near 10% visual weight on a page.
- Do not introduce additional saturated brand colors without explicit product decision.
- Do not use pure black or pure white for text/surfaces when a system token exists.

## Typography System
| Role | Font | Weight Guidance | Usage |
| --- | --- | --- | --- |
| Headings | Cabinet Grotesk | 500-700 | Hero titles, section titles, major labels |
| Body | Geist | 400-500 | Paragraphs, descriptions, table text |
| UI labels/buttons | Geist | 500-600 | Buttons, tabs, chips, form labels |
| Technical labels | Geist Mono | 400-500 | Slugs, IDs, keys in developer tools only |

Typography rules:
- Keep body line length around 65-75 characters where possible.
- Use a clear hierarchy with at least a 1.25 size step between heading levels.
- Avoid all-caps except short labels and badges.

## UI Style Rules
- Style intent: clean, warm, premium, and operationally clear.
- Radius: use `6px` to `8px` for cards and controls unless a component requires a pill shape.
- Shadows: subtle and sparse; avoid heavy drop-shadow styling.
- Layout rhythm: use a consistent spacing scale (`4, 8, 12, 16, 24, 32, 48, 64`).
- Avoid decorative effects that do not improve hierarchy or comprehension.

## Button Rules
- One primary button per decision area; other actions are secondary or ghost.
- Primary button uses `--color-primary` with high-contrast text.
- Provide pressed feedback (`scale` or subtle translate) within 100-160ms.
- Keep labels action-oriented: `View tour`, `Send inquiry`, `Save changes`.
- Do not use more than two button sizes in the same view.

## Card Rules
- Use cards when grouping related content; do not wrap every section in cards.
- Never nest cards inside cards.
- Card structure order: heading or media, key info, secondary info, action row.
- Keep borders light and consistent using `--color-border-light`.

## Tour Card Rules
Required TourCard content:
- 4:3 hero image
- Category badge
- Title
- Location
- Duration
- From price
- Rating and review count
- Two-line short description
- `View tour` CTA
- Favorite button
- Optional tags: `Private`, `Family-friendly`, `Popular`

TourCard behavior:
- Keep CTA visible without requiring hover.
- Keep metadata scan-friendly and aligned across cards in a grid.
- Clamp description to two lines to preserve grid consistency.

## Review Card Rules
- Prioritize reviewer credibility and readability over visual decoration.
- Required fields: rating, review text, reviewer name, optional trip type/date.
- Keep review text line length moderate; avoid dense paragraph blocks.
- Use quiet styling so reviews support trust without overpowering tour discovery.

## Form Rules
- Labels above inputs, helper text below when needed, errors directly under field.
- One-column form layout on mobile; optional two-column layout on desktop only when fields are naturally paired.
- Clearly separate required versus optional fields.
- Validation messages must be plain language and actionable.

## Navigation Rules
- Keep primary public navigation short: core browse + contact actions.
- Ensure a visible contact path at all times on mobile and desktop.
- Use sticky or persistent nav behavior only if it preserves reading space.
- Avoid deep multi-level menus for public pages.

## Filter Rules
- Use a compact filter bar on desktop and a filter drawer/sheet on mobile.
- Show active filter states clearly with removable chips.
- Provide a one-click `Clear all` control whenever multiple filters are available.
- Keep critical sorting and category filters visible without extra clicks.

## Admin Dashboard Visual Tone
- Tone: calm, practical, and low-noise.
- Emphasize table/list utility over decorative marketing patterns.
- Surface operational status clearly: pending, confirmed, needs action.
- Keep controls explicit for tours, bookings, reviews, and site settings.

## Developer Dashboard Visual Tone
- Tone: structured, technical, and access-aware.
- Use clearer system labels and metadata than in owner-facing screens.
- Reserve mono text for keys, slugs, config values, and technical fields.
- Keep this area visually distinct from business-owner operations.

## Accessibility Notes
- Meet WCAG AA contrast for text and interactive controls.
- Provide visible focus states for keyboard navigation.
- Ensure all icon-only actions include accessible names/tooltips.
- Do not rely on color alone for status communication.
- Support reduced motion by minimizing non-essential movement.

## Responsive Design Principles
- Build mobile-first layouts and scale complexity upward.
- Preserve core actions and content on mobile; adapt layout, do not hide essentials.
- Collapse asymmetric desktop sections into single-column mobile flows.
- Keep touch targets at comfortable mobile sizes.
- Avoid layout shifts from dynamic content by reserving media and card dimensions.

## Toast Feedback Rules
- Use a single global Sonner toaster mounted in `app/layout.tsx`.
- Use `toast.success` only after server-confirmed mutation success.
- Use `toast.error` for failed mutations with friendly user language.
- Keep toast copy short, calm, and action-oriented.
- Do not expose raw server/database/internal error details in toast content.

## Pending Interaction Rules
- Every mutation button must have idle and pending labels.
- Pending buttons must disable repeat submission for the current action.
- Pending state should include a spinner and a specific verb phrase (for example: `Saving changes...`).
- Keep button width stable between idle/pending labels where practical to reduce layout shift.

## Interactive State Rules
- Buttons must support default, hover, active/pressed, focus-visible, disabled, and pending states.
- Inputs/selects/textareas must show clear focus-visible styles and invalid states.
- Disabled controls should remain readable while clearly non-interactive.
- Keyboard focus indicators must remain visible and meet contrast expectations.

## Feedback Tone
- Success copy should confirm completion clearly and briefly.
- Error copy should be helpful and retry-oriented.
- Validation messages should stay inline near the relevant field when possible.
