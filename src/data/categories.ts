/* ------------------------------------------------------------------ */
/*  Product categories — Jonathan's final list (23 Nov 2026).           */
/*  Single source of truth for the nav, mega menu, homepage list,       */
/*  /solutions index and each /solutions/:slug page.                    */
/*                                                                      */
/*  `summary` is short holding copy and `img` reuses existing brand     */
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
    summary: 'Large-format graphics that turn walls, glass and floors into part of the brand.',
    img: '/brand/project-corporate.jpg',
  },
  {
    slug: 'signage',
    title: 'Signage',
    summary: 'Illuminated, dimensional and wayfinding signage, designed and installed.',
    img: '/brand/hero-project.jpg',
  },
  {
    slug: 'glazing-films',
    title: 'Glazing Films',
    summary: 'Privacy, manifestation and decorative films for glass partitions and windows.',
    img: '/brand/project-corporate.jpg',
  },
  {
    slug: 'natural-cork',
    title: 'Natural Cork',
    summary: 'Warm, acoustic and sustainable cork wall finishes.',
    img: '/brand/news-materials.jpg',
  },
  {
    slug: 'natural-moss',
    title: 'Natural Moss',
    summary: 'Preserved moss walls that need no light, water or maintenance.',
    img: '/brand/news-project.jpg',
  },
  {
    slug: 'textured-design-panels',
    title: 'Textured Design Panels',
    summary: 'Sculpted 3D panels that add depth, shadow and texture to a wall.',
    img: '/brand/project-retail.jpg',
  },
  {
    slug: 'architectural-greenery',
    title: 'Architectural Greenery',
    summary: 'Green walls and planting for commercial interiors.',
    img: '/brand/project-hospitality.jpg',
  },
  {
    slug: 'industrial-finishes',
    title: 'Industrial Finishes',
    summary: 'Concrete, metal and raw-material effects for walls and joinery.',
    img: '/brand/news-studio.jpg',
  },
  {
    slug: 'wooden-wall-panels',
    title: 'Wooden Wall Panels',
    summary: 'Timber slat and panel systems for feature walls and ceilings.',
    img: '/brand/news-materials.jpg',
  },
]

export const categoryHref = (slug: string) => `/solutions/${slug}`

export const findCategory = (slug: string | undefined) =>
  CATEGORIES.find((c) => c.slug === slug)
