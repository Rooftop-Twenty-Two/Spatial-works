/* ------------------------------------------------------------------ */
/*  Site-wide switches.                                                */
/* ------------------------------------------------------------------ */

/**
 * Projects are hidden until Jonathan has new photography (his email of
 * 14 Dec 2026: launch without projects rather than show historical ones;
 * reinstate once Mediolanum is photographed).
 *
 * `false` removes every projects surface: the homepage "Recent
 * installations" rail, the Projects link in the header, mobile menu and
 * footer, the featured project in the Solutions mega menu, the "See
 * projects" button in Our Work, the project links on the About page, and
 * the /projects and /projects/:slug routes (which then redirect to /).
 *
 * Set to `true` to bring all of it back.
 */
export const SHOW_PROJECTS = false

/**
 * The About page's testimonials carousel and "Brands we work with" logo
 * grid are stand-ins: the quotes are fictional and the logos are
 * placeholder marks. Hidden until Jonathan supplies real ones.
 *
 * Set to `true` only once the quotes in TESTIMONIALS and the logos in
 * CLIENTS (src/components/Sections.tsx) have been replaced with real ones.
 */
export const SHOW_SOCIAL_PROOF = false
