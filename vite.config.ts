import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { LIVE_ROUTES, NOT_FOUND_META, SITE_URL, canonicalUrl } from './src/config/seo'
import type { PageMeta } from './src/config/seo'
import { SHOW_PROJECTS } from './src/config/site'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** index.html with this page's title, description, canonical (or noindex) in place. */
function withHead(html: string, meta: PageMeta) {
  const tags = meta.noindex
    ? '<meta name="robots" content="noindex" />'
    : `<link rel="canonical" href="${escapeHtml(canonicalUrl(meta.path))}" />`
  const out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>\n    ${tags}`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    )
  if (!out.includes(`<title>${escapeHtml(meta.title)}</title>`) || !out.includes(escapeHtml(meta.description))) {
    throw new Error(`prerender-head: could not set the head tags for ${meta.path}`)
  }
  return out
}

/**
 * After the build, write one HTML file per live route so each URL is served
 * with its own <title>, meta description and canonical before any JavaScript
 * runs: dist/index.html for "/", dist/about/index.html for "/about", and so on.
 * dist/404.html is the not-found page; Vercel serves it with a 404 status for
 * any path that has no file. Also checks public/sitemap.xml lists exactly the
 * live routes, so the two can't drift apart.
 */
function prerenderHead(): Plugin {
  let outDir = 'dist'
  return {
    name: 'prerender-head',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      if (SHOW_PROJECTS && !LIVE_ROUTES.some((r) => r.path.startsWith('/projects'))) {
        throw new Error(
          'prerender-head: SHOW_PROJECTS is true but /projects is not in LIVE_ROUTES (src/config/seo.ts). ' +
            'Add the projects pages there and to public/sitemap.xml, or they will return 404 on direct load.',
        )
      }

      const sitemap = readFileSync(join(outDir, 'sitemap.xml'), 'utf8')
      const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort()
      const expected = LIVE_ROUTES.map((r) => canonicalUrl(r.path)).sort()
      if (listed.join('\n') !== expected.join('\n')) {
        throw new Error(
          `prerender-head: public/sitemap.xml does not match LIVE_ROUTES in src/config/seo.ts.\n` +
            `  sitemap: ${listed.join(', ')}\n  routes:  ${expected.join(', ')}`,
        )
      }
      if (!readFileSync(join(outDir, 'robots.txt'), 'utf8').includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
        throw new Error('prerender-head: public/robots.txt is missing the Sitemap line')
      }

      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      for (const meta of LIVE_ROUTES) {
        const file = meta.path === '/' ? join(outDir, 'index.html') : join(outDir, meta.path, 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, withHead(template, meta))
      }
      writeFileSync(join(outDir, '404.html'), withHead(template, NOT_FOUND_META))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderHead()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
