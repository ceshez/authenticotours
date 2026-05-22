# Frontend Implementation Plan

## How Codex should use this file
- Use this file to implement page layouts and component assembly order.
- Follow this plan after loading brand and design-system docs.
- Do not redefine tokens or brand rules here; reference `docs/brand-identity.md` and `docs/design-system.md`.

## Scope
This plan covers visual structure and implementation sequencing for:
- Public pages
- Auth and account pages
- Admin pages
- Developer pages
- Shared reusable components

Primary user action across the public experience:
`Find a trusted tour and contact/book with minimal friction.`

## Public Page Visual Structure
- Keep public pages image-led, trust-forward, and conversion-aware.
- Maintain a clear top-to-bottom hierarchy: context -> comparison -> proof -> contact.
- Keep WhatsApp/contact actions visible in key decision moments.

## Home Page Sections
| Section | Purpose | Main Content | Layout Direction |
| --- | --- | --- | --- |
| Hero | Establish trust and value quickly | Headline, supporting copy, primary CTA, contact CTA | Left-aligned copy + high-quality travel image |
| Featured tours | Fast discovery | Selected tour cards with key metadata | One featured card + supporting grid |
| Why choose Authenticotours | Trust differentiation | Local expertise, safety, personalization points | Clean two-column content band |
| Categories/experiences | Browsing entry points | Adventure, nature, beaches, culture, private | Responsive category tiles/chips |
| Reviews/testimonials | Social proof | Ratings, selected quotes, reviewer context | Lightweight review card layout |
| About preview | Human credibility | Short company story, local roots | Editorial text + image block |
| CTA/contact | Conversion | Contact actions and response expectations | Focused action area with minimal distractions |
| Footer | Persistent orientation | Links, contact details, business essentials | Compact structured footer |

## Tours Listing Layout
- Header: page title, short guidance, result count.
- Filter zone: category, duration, price range, rating, sort.
- Content zone: responsive grid with consistent TourCard heights.
- Empty state: clear fallback copy and reset filters action.
- Mobile: filter drawer + persistent sort control.

## Tour Detail Layout
Required sections:
- Image gallery
- Main tour information
- Sticky booking/contact card on desktop
- Inline booking/contact card on mobile
- Itinerary
- Includes / not included
- Recommendations
- Reviews
- Related tours

Layout pattern:
- Desktop: two-column top section (main info left, sticky booking card right).
- Mobile: single column with booking card placed after key summary content.
- Keep section anchors or quick-jump support for long pages.

## About Page Layout
- Section 1: brand story and local origin.
- Section 2: service principles and traveler promise.
- Section 3: trust/support signals (experience, personalization, reliability).
- Section 4: conversion CTA for tours/contact.

## Contact Page Layout
- Primary path: WhatsApp contact and response expectation.
- Secondary path: structured inquiry form.
- Support content: business contact details and planning guidance.
- Keep form concise and reduce required fields to essentials.

## Reviews Page Layout
- Top summary: overall rating and review count.
- Filter/sort controls for relevance and recency.
- Review feed with readable cards and pagination/load-more pattern.
- Optional side panel or inline CTA linking to tours/contact.

## Login/Register Layout
- Minimal, trust-first, low-distraction layout.
- Keep auth form central with clear labels and actionable errors.
- Provide plain-language links between login and registration.
- Avoid promotional clutter on auth pages.

## Account Pages Layout
Routes:
- `/account`
- `/account/bookings`
- `/account/favorites`

Layout direction:
- Clear top-level account navigation.
- Booking views prioritize status, date, and contact context.
- Favorites view uses reusable TourCard grid behavior.
- Keep account actions simple and reversible where possible.

## Admin Pages Layout
Routes:
- `/admin`
- `/admin/tours`
- `/admin/bookings`
- `/admin/reviews`
- `/admin/settings`

Business focus:
- Managing tours
- Managing bookings
- Managing reviews
- Editing site settings

Layout direction:
- Dense but readable operational UI.
- Consistent side/top navigation shell.
- Table-first patterns with focused detail panels/forms.

## Developer Pages Layout
Routes:
- `/developer`
- `/developer/sections`
- `/developer/site-config`

Developer focus:
- Content sections
- Site config
- Navigation
- Technical settings

Layout direction:
- Clearly marked as restricted technical area.
- More explicit metadata labels and config grouping.
- Keep distinct from owner-facing admin visual language.

## Reusable Component Inventory
Required shared components:
- `PublicNavbar`
- `PublicFooter`
- `HeroSection`
- `TourCard`
- `TourGrid`
- `TourFilters`
- `ReviewCard`
- `CTASection`
- `ContactForm`
- `AdminSidebar`
- `AdminTopbar`
- `DashboardCard`
- `TourForm`
- `EmptyState`
- `LoadingState`
- `ErrorState`

Component contract note:
- `TourCard` must preserve all required fields and behaviors defined in `docs/design-system.md`.

## Image Strategy
- Use authentic Costa Rica imagery with consistent color tone and quality.
- Prioritize real tours, landscapes, and local context over generic stock compositions.
- Keep image aspect rules consistent (`4:3` for tour cards; mixed but controlled ratios for galleries).
- Optimize for performance with responsive sizes and lazy loading where appropriate.
- Provide meaningful alt text tied to location/activity context.

## Implementation Order
1. Apply visual tokens and typography from `docs/design-system.md`.
2. Build public layout shell (`PublicNavbar`, `PublicFooter`, section spacing framework).
3. Implement `TourCard`, `TourGrid`, and `TourFilters` first.
4. Implement public pages in order: home -> tours listing -> tour detail -> about -> contact -> reviews.
5. Implement auth pages (login/register) and account pages.
6. Implement admin shell/components and admin pages.
7. Implement developer shell/components and developer pages.
8. Add empty/loading/error states across all major surfaces.
9. Run responsive and accessibility pass before visual polish.

## Rules for Future Codex Prompts
- Reference all three docs before generating UI code:
  - `docs/brand-identity.md`
  - `docs/design-system.md`
  - `docs/frontend-implementation-plan.md`
- Preserve required TourCard and tour detail structures.
- Keep admin and developer areas functionally and visually distinct.
- Do not add new brand colors or typography without explicit direction.
- Prefer reusable components over page-specific one-off UI blocks.
- Keep implementation incremental and route-by-route to match roadmap phases.
