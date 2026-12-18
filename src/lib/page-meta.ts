import { useEffect } from 'react'

import { canonicalUrl } from '@/config/seo'
import type { PageMeta } from '@/config/seo'

/** Find a <head> tag by selector, creating it if missing. */
function headTag<K extends 'meta' | 'link'>(tag: K, selector: string, init: Record<string, string>) {
  let el = document.head.querySelector<HTMLElementTagNameMap[K]>(selector)
  if (!el) {
    el = document.createElement(tag)
    for (const [k, v] of Object.entries(init)) el.setAttribute(k, v)
    document.head.appendChild(el)
  }
  return el
}

/**
 * Keeps <title>, meta description, canonical and robots in step with the
 * current page during client-side navigation. The same values are written
 * into each route's HTML at build time (see vite.config.ts), so this only
 * matters once the app is running.
 */
export function usePageMeta(meta: PageMeta) {
  const { path, title, description, noindex } = meta

  useEffect(() => {
    document.title = title
    headTag('meta', 'meta[name="description"]', { name: 'description' }).setAttribute('content', description)

    const canonical = document.head.querySelector('link[rel="canonical"]')
    const robots = document.head.querySelector('meta[name="robots"]')
    if (noindex) {
      // The not-found view: no canonical, and keep it out of the index.
      canonical?.remove()
      headTag('meta', 'meta[name="robots"]', { name: 'robots' }).setAttribute('content', 'noindex')
    } else {
      robots?.remove()
      headTag('link', 'link[rel="canonical"]', { rel: 'canonical' }).setAttribute('href', canonicalUrl(path))
    }
  }, [path, title, description, noindex])
}
