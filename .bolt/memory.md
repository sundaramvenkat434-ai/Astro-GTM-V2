# Project memory

## Product intent & audience

- Project is **AstroGTM** (astrogtm.com), a Next.js marketing/product site.
- Features a dedicated **AstroRank** page at `/astrorank` (a product/landing page).
- Also includes admin and tools-directory routes plus other public pages.

## Brand personality & voice

- No explicit brand voice signals yet; site appears product/marketing-oriented with a named flagship feature (AstroRank).

## Visual design & UX direction

- Stack inferred: Tailwind CSS + shadcn/ui components + Lucide React icons (per template defaults).
- Standard responsive marketing-site structure with public pages and an admin area.

## Decisions, constraints & rationale

- Root domain (`https://www.astrogtm.com`) must serve the homepage directly — the permanent redirect from `/` to `/astrorank` was deliberately removed (user decision).
- `/astrorank` must remain directly accessible as a standalone page; the redirect removal should not delete or break that route.
- Existing admin, tools directory, and other public routes should remain untouched by routing changes.

## Open questions & assumptions

- Assumed: the redirect lived in Next.js routing/middleware config (redirects/rewrites) rather than an external host or DNS rule — confirm if the redirect persists after deploy.
- Unknown: whether other redirects or canonical-domain rules (e.g., www vs. apex) exist that might interact with the homepage routing.