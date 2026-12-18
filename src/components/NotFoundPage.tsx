import { ArrowButton } from '@/components/ui/button-with-icon'
import { Container, SiteShell } from '@/components/Sections'
import { NOT_FOUND_META } from '@/config/seo'
import { usePageMeta } from '@/lib/page-meta'

/* ------------------------------------------------------------------ */
/*  Any URL that isn't a live route. On Vercel these requests are       */
/*  answered with dist/404.html and a real 404 status; the page also    */
/*  carries <meta name="robots" content="noindex"> as a fallback.       */
/* ------------------------------------------------------------------ */

export function NotFoundPage() {
  usePageMeta(NOT_FOUND_META)

  return (
    <SiteShell>
      <main>
        <section className="bg-sw-white pb-24 pt-16 md:pb-32 md:pt-24">
          <Container>
            <span className="eyebrow text-sw-orange">404</span>
            <h1 className="track-display mt-5 max-w-3xl text-4xl font-bold leading-[1.02] md:text-6xl">
              Page not found
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">
              The page you&apos;re looking for doesn&apos;t exist or has moved.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ArrowButton href="/" tone="dark">
                Back to the homepage
              </ArrowButton>
            </div>
          </Container>
        </section>
      </main>
    </SiteShell>
  )
}
