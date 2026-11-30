import { LOREM_SHORT } from '@/components/Placeholder'

/* ------------------------------------------------------------------ */
/*  Product categories — Jonathan's final list (23 Nov 2026).           */
/*  Single source of truth for the nav, mega menu, homepage list,       */
/*  /solutions index and each /solutions/:slug page.                    */
/*                                                                      */
/*  `summary` is lorem ipsum and `img` reuses existing brand     */
/*  photography. Both are PLACEHOLDERS until Jonathan supplies the      */
/*  real copy and images for each category.                             */
/* ------------------------------------------------------------------ */

export type Category = {
  slug: string
  title: string
  summary: string
  img: string
}

export const CATEGORIES: Category[] = [
  {
    slug: 'environmental-graphics',
    title: 'Environmental Graphics',
    summary: LOREM_SHORT,
    img: '/brand/project-corporate.jpg',
  },
  {
    slug: 'signage',
    title: 'Signage',
    summary: LOREM_SHORT,
    img: '/brand/hero-project.jpg',
  },
  {
    slug: 'glazing-films',
    title: 'Glazing Films',
    summary: LOREM_SHORT,
    img: '/brand/project-corporate.jpg',
  },
  {
    slug: 'natural-cork',
    title: 'Natural Cork',
    summary: LOREM_SHORT,
    img: '/brand/news-materials.jpg',
  },
  {
    slug: 'natural-moss',
    title: 'Natural Moss',
    summary: LOREM_SHORT,
    img: '/brand/news-project.jpg',
  },
  {
    slug: 'textured-design-panels',
    title: 'Textured Design Panels',
    summary: LOREM_SHORT,
    img: '/brand/project-retail.jpg',
  },
  {
    slug: 'architectural-greenery',
    title: 'Architectural Greenery',
    summary: LOREM_SHORT,
    img: '/brand/project-hospitality.jpg',
  },
  {
    slug: 'industrial-finishes',
    title: 'Industrial Finishes',
    summary: LOREM_SHORT,
    img: '/brand/news-studio.jpg',
  },
  {
    slug: 'wooden-wall-panels',
    title: 'Wooden Wall Panels',
    summary: LOREM_SHORT,
    img: '/brand/news-materials.jpg',
  },
]

export const categoryHref = (slug: string) => `/solutions/${slug}`

export const findCategory = (slug: string | undefined) =>
  CATEGORIES.find((c) => c.slug === slug)
