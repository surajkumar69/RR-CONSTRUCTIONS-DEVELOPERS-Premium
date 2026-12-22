# RR CONSTRUCTIONS & DEVELOPERS — Official Website

Premium, responsive Next.js website positioned for **RR CONSTRUCTIONS & DEVELOPERS** — a construction, real estate development, architectural planning, interior design, and project management company based in Horamavu, Bangalore, Karnataka.

## Brand Identity

- **Business Name:** RR CONSTRUCTIONS & DEVELOPERS
- **Tagline:** BUILD • PLAN • GROW
- **Location:** Horamavu, Bangalore, Karnataka, India
- **Primary Phone / WhatsApp:** +91 98455 40106 (`https://wa.me/919845540106?text=hello`)
- **Alternative Phone:** +91 7349683955
- **Colors:** Navy Blue `#092B5B`, Grey `#55565B`, White `#FFFFFF`, Light Grey `#F4F5F7`

## Pages & Capabilities

- `/` — Cinematic homepage with full-width twilight development hero, executive positioning, 5 core divisions, featured portfolio concepts, 7 Why Choose Us pillars, 5-stage process, and WhatsApp enquiry banner.
- `/about` — Company positioning, **BUILD • PLAN • GROW** philosophy, and core standards.
- `/services` — Detailed sections for **Residential Construction**, **Real Estate & Property Development**, **Architectural Design & Planning**, **Interior Design**, and **Project Management**.
- `/projects` — Interactive portfolio covering **Residential Projects**, **Luxury Villas**, **Independent Houses**, **Apartment Developments**, **Commercial Developments**, and **Interior Projects**, with category filters, accessible `<dialog>` quick-view lightbox, and clear sample-visual labeling.
- `/projects/[slug]` — Static-exported individual project detail pages with design highlights, concept profiles, related concepts, and WhatsApp enquiry handoff.
- `/contact` — Phone numbers, Horamavu location, Google Maps embed, WhatsApp enquiry card, and validated enquiry form.

## Tech Stack & Deployment

- **Framework:** Next.js 15 (App Router, TypeScript, `output: "export"`)
- **Styling:** Tailwind CSS v4 with subtle CSS scroll-driven reveals & parallax
- **Deployment:** Cloudflare Workers Static Assets (`wrangler.jsonc` → `./out`)

## Scripts

```bash
npm run dev
npm run build
npm run typecheck
npm run deploy
```
