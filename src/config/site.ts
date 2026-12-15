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
