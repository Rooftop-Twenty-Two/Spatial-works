/* ------------------------------------------------------------------ */
/*  Page titles, meta descriptions and canonical URLs.                 */
/*                                                                      */
/*  One entry per live route. Used in two places:                       */
/*  - in the browser, by usePageMeta (src/lib/page-meta.ts), so the     */
/*    <head> follows client-side navigation;                            */
/*  - at build time, by the prerender-head plugin in vite.config.ts,    */
/*    which writes dist/<route>/index.html with these tags already in   */
/*    the HTML, so search engines and link previews see them without    */
/*    running JavaScript.                                               */
/*                                                                      */
/*  Titles and descriptions are taken from each page's own heading and  */
/*  intro copy. Adding a route? Add it to LIVE_ROUTES and to            */
/*  public/sitemap.xml (the build fails if the two disagree).           */
/*                                                                      */
/*  Relative imports only: vite.config.ts imports this file, and the    */
/*  '@' alias does not exist there.                                     */
/* ------------------------------------------------------------------ */

import { CATEGORIES } from '../data/categories'

/** Production address. Canonicals and the sitemap always point here, on every deployment. */
export const SITE_URL = 'https://www.spatialworks.ie'

export type PageMeta = {
  /** Route path, e.g. '/about'. No trailing slash except for the homepage. */
  path: string
  title: string
  description: string
  /** Adds <meta name="robots" content="noindex">. Only the not-found view uses it. */
  noindex?: boolean
}

export const canonicalUrl = (path: string) => `${SITE_URL}${path}`

export const HOME_META: PageMeta = {
  path: '/',
  title: 'Spatial Works — Exceptional Spaces, Expertly Crafted',
  description:
    'We transform corporate workplaces through environmental graphics, signage and architectural finishes, bringing creative thinking and material expertise to the spaces people use every day.',
}

export const ABOUT_META: PageMeta = {
  path: '/about',
  title: 'About: One team, from first sketch to final fix — Spatial Works',
  description:
    "We're a Dublin studio that designs, supplies and installs the parts of a space people actually notice — the signage, the feature walls, the finishes and the branded detail.",
}

export const CONTACT_META: PageMeta = {
  path: '/contact',
  title: "Contact: Let's build something exceptional — Spatial Works",
  description:
    "Tell us about the space, the brief and the deadline. We design, supply and install — and we'll tell you straight what works.",
}

export const SOLUTIONS_META: PageMeta = {
  path: '/solutions',
  title: 'Solutions: A finish for every surface, brief and budget — Spatial Works',
  description:
    'A finish for every surface, brief and budget. Nine product categories, each designed, supplied and installed by our team.',
}

/** /solutions/:slug — the category name as the title, its summary as the description. */
export const categoryMeta = (slug: string): PageMeta | undefined => {
  const c = CATEGORIES.find((cat) => cat.slug === slug)
  return c && { path: `/solutions/${c.slug}`, title: `${c.title} — Spatial Works`, description: c.summary }
}

/** Shown for any URL that isn't a live route. Never indexed. */
export const NOT_FOUND_META: PageMeta = {
  path: '/404',
  title: 'Page not found — Spatial Works',
  description: "The page you're looking for doesn't exist or has moved.",
  noindex: true,
}

/**
 * Every live route. /projects is left out while SHOW_PROJECTS is false; when
 * it is switched back on, add the projects pages here and to the sitemap.
 */
export const LIVE_ROUTES: PageMeta[] = [
  HOME_META,
  ABOUT_META,
  CONTACT_META,
  SOLUTIONS_META,
  ...CATEGORIES.map((c) => categoryMeta(c.slug)!),
]
