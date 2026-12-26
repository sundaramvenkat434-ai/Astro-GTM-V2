# Project memory

## Product intent & audience

- **AstroGTM** (astrogtm.com): Next.js marketing/product site with a flagship **AstroRank** page at `/astrorank`, plus an admin route (`/admin`), a tools-directory, and other public pages.
- User is preparing a DNS/domain switch: domain will point to Cloudflare instead of Bolt hosting; the Bolt-hosted site (old tools-directory homepage) will be replaced by this project.

## Brand personality & voice

- Product/marketing-oriented; no explicit voice signals yet.

## Visual design & UX direction

- Tailwind CSS + shadcn/ui + Lucide React icons (template defaults per `.bolt/prompt`).
- Standard responsive marketing-site structure; no custom design decisions recorded yet.

## Decisions, constraints & rationale

- A redirect from `/` (and apex → www) to `/astrorank` exists in this project; earlier plan to remove it was replaced by user-approved direction:
  - Change redirect to **temporary (307)** with `Cache-Control: no-store` so browsers stop caching it; do not remove it — visitors should still land on `/astrorank` until DNS switch.
  - Keep `/astrorank`, homepage, admin, tools directory, and other routes unchanged.
- Rationale: permanent (308) redirects are cached by browsers; after the DNS switch, cached redirects could keep sending past visitors to `/astrorank`. Temporary + no-store prevents new caching; `/astrorank` remains a real page so nothing breaks for already-cached visitors.
- Domain switch guidance (user-informed):
  - Connect both apex (`astrogtm.com`) and `www` — the project forwards apex → www.
  - **Do not** add a www → apex forward in Cloudflare (risk of redirect loop with cached redirects).
- Pre-switch checklist: verify `/admin` and tools directory remain reachable via the project's own Bolt address after DNS cutover.

## Open questions & assumptions

- Assumed: redirect lives in Next.js routing/middleware config; confirm behavior after deploy.
- Unknown: any other redirects or canonical-domain rules (www vs. apex) that might interact with routing.
- Unresolved: whether admin and tools-directory need to stay live post-switch or only via the Bolt project URL.