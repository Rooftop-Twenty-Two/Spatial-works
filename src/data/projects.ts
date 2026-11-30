/* ------------------------------------------------------------------ */
/*  Projects / case studies — single source of truth for the homepage   */
/*  rail, mega menu feature, /projects index and /projects/:slug pages. */
/*                                                                      */
/*  PLACEHOLDER — these six are stand-in projects with reused brand     */
/*  photography. Replace with Jonathan's real case studies (title,      */
/*  sector, location, summary, images) before launch.                   */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string
  title: string
  sector: string
  location: string
  summary: string
  img: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'flagship-retail-feature-wall',
    title: 'Flagship Retail Feature Wall',
    sector: 'Retail',
    location: 'Grafton St, Dublin',
    summary: 'A full-height feature wall and illuminated signage for a flagship store.',
    img: '/brand/project-retail.jpg',
  },
  {
    slug: 'hospitality-lounge-biophilic',
    title: 'Hospitality Lounge Biophilic',
    sector: 'Hospitality',
    location: 'Docklands, Dublin',
    summary: 'Green walls and natural finishes for a hotel lounge.',
    img: '/brand/project-hospitality.jpg',
  },
  {
    slug: 'corporate-hq-reception',
    title: 'Corporate HQ Reception',
    sector: 'Corporate',
    location: 'Sandyford, Dublin',
    summary: 'A branded reception and wayfinding for a corporate headquarters.',
    img: '/brand/project-corporate.jpg',
  },
  {
    slug: 'preserved-moss-installation',
    title: 'Preserved Moss Installation',
    sector: 'Biophilic',
    location: 'Grafton St, Dublin',
    summary: 'A preserved moss feature wall for a retail flagship.',
    img: '/brand/news-project.jpg',
  },
  {
    slug: 'illuminated-facade-signage',
    title: 'Illuminated Facade Signage',
    sector: 'Signage',
    location: 'City Centre, Dublin',
    summary: 'Dimensional illuminated signage for a city-centre facade.',
    img: '/brand/hero-project.jpg',
  },
  {
    slug: 'material-and-finish-library',
    title: 'Material & Finish Library',
    sector: 'Studio',
    location: 'Spatial Works, Dublin',
    summary: 'Our in-house library of materials and finishes.',
    img: '/brand/news-materials.jpg',
  },
]

export const projectHref = (slug: string) => `/projects/${slug}`

export const findProject = (slug: string | undefined) =>
  PROJECTS.find((p) => p.slug === slug)
