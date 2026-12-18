# Spatial Works — Homepage

Marketing homepage for **Spatial Works**, a Dublin studio for signage, feature walls,
branded interiors and architectural finishes. Built with React 19 + Vite + Tailwind v4,
following the Spatial Works Complete Brand Guidelines.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to /dist
```

## Brand system

| Token | Value | Use |
|-------|-------|-----|
| `sw-orange` (Grenadier) | `#DD3E00` | Primary accent, CTAs |
| `sw-black` | `#020219` | Text, dark sections |
| `sw-white` | `#FFFFFF` | Base |
| `graphite / space / steel / smoke / cloud` | grey scale | Secondary / surfaces |

- **Type:** Geist only — the sole brand typeface (Regular/Medium/Demi-Bold/Bold), loaded from Google Fonts. Body copy 18px; type scale H1 64 / H2 48 / H3 36 / Subhead 24 / Paragraph 18.
- **Tokens** are defined in `src/index.css` via Tailwind v4 `@theme`.
- **Logos & emblem** live in `public/brand/` (cropped from the official SVG kit).

## Structure

- `src/App.tsx` — renders `Page`
- `src/components/Sections.tsx` — `Page` shell, `Header`, `OverlayMenu`, `Hero`, `Why`,
  `ShowcaseScroll`, `Solutions`, `Projects`, `Testimonials`, `CompanyNews`, `CtaBand`, `Footer`
- `src/components/ui/` — reusable primitives (shadcn-style): `button`, `origin-button`,
  `button-with-icon` (`ArrowButton`)
- `src/lib/utils.ts` — `cn()` (clsx + tailwind-merge)
- `@/*` path alias → `src/*` (configured in `vite.config.ts` + `tsconfig.app.json`)

## Buttons (`components/ui`)

Two canonical button styles, both in brand colours and Geist **medium**:

- **`ArrowButton`** (`button-with-icon.tsx`) — use for any **directional / arrow** CTA. A
  pill with a Grenadier arrow badge that slides across and rotates on hover. Renders as an
  `<a>` when given `href`. Tones: `dark` (black pill, light surfaces), `light` (white pill,
  dark surfaces), `outline` (secondary).
- **`OriginButton`** (`origin-button.tsx`) — use for **general** (non-arrow) buttons. A pill
  that fills with ink from the pointer on hover (motion); keyboard + pointer accessible.

Both consume shadcn-compatible semantic tokens (`--color-primary`, `--color-card`,
`--color-ring`, …) defined in `index.css` and mapped to the brand. `ui/button.tsx` is the
base shadcn `Button` (used by `ArrowButton`).

## Header & navigation

`Header` is a fixed bar that **reveals on scroll-up and hides on scroll-down** (always shown
near the top). On desktop (`lg+`) it shows the **red** logo, an animated **mega menu** under
"Solutions" (Solutions / Biophilic / Branding columns), the other nav links, and a
"Get in touch" `ArrowButton`. The bar runs **full width** (no max-width cap). Below `lg` it
collapses to a hamburger that opens the full-screen `OverlayMenu`.

## Header & navigation

`Header` is a fixed bar that **reveals on scroll-up and hides on scroll-down** (always shown
near the top). On desktop (`lg+`) it shows the logo, an animated **mega menu** under
"Solutions" (Solutions / Biophilic / Branding columns), the other nav links, and a
"Get in touch" CTA. Below `lg` it collapses to a hamburger that opens the full-screen
`OverlayMenu`.

## Hero

Edge-to-edge rounded black panel (no frame border) with a real project photo
(`public/brand/hero-project.jpg`) filling it full-bleed behind a **soft, bottom-weighted
scrim**. The headline ("Exceptional spaces, expertly crafted") sits over it in white, with
supporting copy + an "Our services" `ArrowButton` along the bottom. No red text on dark.

## Sections

- **ShowcaseScroll** — sticky scroll-driven section between `Why` and `Solutions`: left text
  box, right image that **expands from the side to near-full-screen** as you scroll.
- **Projects** — slow, continuous horizontal **case-study rail** (CSS marquee, pauses on
  hover, respects `prefers-reduced-motion`) with edge fades.
- **Testimonials** — a single-card **carousel** (prev/next arrows) with a grey client logo,
  followed by a scrolling **"Trusted by"** logo rail.
- **Contact** (`#contact`) — **image-first**: copy + "Contact our team" `PillCta` on the
  left, two tall portrait photos on the right (black section).

## Images

Real architectural photography in `public/brand/` (`hero-project`, `project-retail`,
`project-hospitality`, `project-corporate`, `news-studio`, `news-project`, `news-materials`).

Client logos are **placeholder mono SVG marks** in `public/brand/clients/` (grey, emblem +
wordmark) — swap for real client logos when available. The `Why` pillars are a clean
monochrome index (no imagery); the "S" emblem (`emblem-white.svg`) appears on the contact
section. Section backgrounds use White and Black (Grenadier only as an accent, never as
red text on a dark surface).

## Solutions content and the projects switch

- **Solution pages** — copy and images for all nine categories live in `src/data/categories.ts`.
  The wording is Jonathan's, verbatim from his MarkUp review (13 Dec 2026); check with him
  before changing it. Images are in `public/images/solutions/<slug>/` as WebP
  (`<slug>-hero.webp`, a 960px `-hero-960.webp` copy for cards, and `<slug>-gallery-*.webp`).
- **Projects are hidden** — `SHOW_PROJECTS` in `src/config/site.ts` is `false` until Jonathan
  has new photography. It removes the homepage rail, the Projects nav/footer links, the mega
  menu's featured project, the "See projects" button, the About page's project links and the
  `/projects` routes (which then show the not-found page). Set it to `true` to bring everything
  back, and add the projects pages to `LIVE_ROUTES` in `src/config/seo.ts` and to
  `public/sitemap.xml` (the build stops with a reminder if you don't).
- **About page testimonials and client logos are hidden** — `SHOW_SOCIAL_PROOF` in the same
  file is `false` because the quotes are fictional and the logos are stand-ins. Replace them
  with real ones before setting it to `true`.
- The homepage no longer shows the "Trusted by" logo ticker or the testimonials carousel
  (the `Testimonials` component is still used on the About page).

## SEO, not-found page and headers

- **Titles, descriptions and canonicals** for every live route are in `src/config/seo.ts`
  (canonicals always point at `https://www.spatialworks.ie`). `usePageMeta` keeps the `<head>`
  in step during client-side navigation, and the `prerender-head` plugin in `vite.config.ts`
  writes `dist/<route>/index.html` with the same tags at build time, so crawlers see them
  without running JavaScript.
- **`public/robots.txt` and `public/sitemap.xml`** are static files. The build fails if the
  sitemap doesn't list exactly the routes in `LIVE_ROUTES`.
- **Unknown URLs** get `dist/404.html` from Vercel with a real 404 status, and the app renders
  the "Page not found" view (`NotFoundPage`, also `noindex`). There is deliberately no SPA
  catch-all rewrite in `vercel.json`: every live route has its own HTML file, so a new route
  must be added to `LIVE_ROUTES` or it will 404 on a direct load.
- **Security headers** (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) are set
  in `vercel.json`. HSTS comes from Vercel's platform default and isn't overridden here.

## Contact form

The Contact page posts to the Jotform form "Spatial Works – Contact" (ID and
field names in `src/config/site.ts`, request in `src/lib/jotform.ts`). No API
key is used. Jotform sends the notification emails; recipients are set in
Jotform under the form's Settings → Emails, not in this repo.
