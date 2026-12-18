import { useParams } from 'react-router-dom'

import { ArrowButton } from '@/components/ui/button-with-icon'
import { SmartLink } from '@/components/ui/smart-link'
import { Container, CtaBand, SiteShell } from '@/components/Sections'
import { CATEGORIES, cardImg, categoryHref, findCategory } from '@/data/categories'
import type { Category, CategoryImage } from '@/data/categories'
import { NotFoundPage } from '@/components/NotFoundPage'
import { SOLUTIONS_META, categoryMeta } from '@/config/seo'
import { usePageMeta } from '@/lib/page-meta'

/* ------------------------------------------------------------------ */
/*  Shared card — image + title + summary, links to the category page  */
/* ------------------------------------------------------------------ */

function CategoryCard({ c }: { c: Category }) {
  return (
    <SmartLink href={categoryHref(c.slug)} className="group block">
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl ring-1 ring-sw-black/5">
        <img
          src={cardImg(c)}
          alt={c.hero.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ objectPosition: c.hero.position }}
        />
      </div>
      <h3 className="track-display mt-4 text-xl font-medium transition-colors group-hover:text-sw-orange">
        {c.title}
      </h3>
      <p className="mt-1 max-w-xs text-base leading-relaxed text-graphite">{c.summary}</p>
    </SmartLink>
  )
}

/* ------------------------------------------------------------------ */
/*  Gallery — large image on the left, two stacked on the right. With   */
/*  only two images they sit side by side, so there is no empty block.  */
/* ------------------------------------------------------------------ */

function GalleryImage({ image, className = '' }: { image: CategoryImage; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl ring-1 ring-sw-black/5 ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
        style={{ objectPosition: image.position }}
      />
    </div>
  )
}

function Gallery({ images }: { images: CategoryImage[] }) {
  const [large, ...rest] = images
  if (!large) return null

  if (rest.length < 2) {
    return (
      <Container className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-2">
        {images.map((image) => (
          <GalleryImage key={image.src} image={image} className="aspect-[4/3]" />
        ))}
      </Container>
    )
  }

  return (
    <Container className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-3">
      <GalleryImage image={large} className="relative aspect-[4/3] md:col-span-2 md:aspect-auto md:[&>img]:absolute md:[&>img]:inset-0" />
      <div className="grid grid-cols-1 gap-6">
        {rest.slice(0, 2).map((image) => (
          <GalleryImage key={image.src} image={image} className="aspect-[4/3]" />
        ))}
      </div>
    </Container>
  )
}

/* ------------------------------------------------------------------ */
/*  /solutions — index of all nine categories                          */
/* ------------------------------------------------------------------ */

export function SolutionsIndexPage() {
  usePageMeta(SOLUTIONS_META)

  return (
    <SiteShell>
      <main>
        <section className="bg-sw-white pb-12 pt-16 md:pb-16 md:pt-24">
          <Container>
            <span className="eyebrow text-sw-orange">Solutions</span>
            <h1 className="track-display mt-5 max-w-3xl text-4xl font-bold leading-[1.02] md:text-6xl">
              A finish for every surface, brief and budget
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">
              Nine product categories, each designed, supplied and installed by
              our team.
            </p>
          </Container>
        </section>

        <section className="bg-sw-white pb-20 md:pb-28">
          <Container>
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((c) => (
                <CategoryCard key={c.slug} c={c} />
              ))}
            </div>
          </Container>
        </section>

        <CtaBand />
      </main>
    </SiteShell>
  )
}

/* ------------------------------------------------------------------ */
/*  /solutions/:slug — one page per category                           */
/* ------------------------------------------------------------------ */

export function CategoryPage() {
  const { slug } = useParams()
  const category = findCategory(slug)

  // Unknown slug: the same not-found view as any other unknown URL.
  if (!category) return <NotFoundPage />
  return <CategoryPageContent category={category} />
}

function CategoryPageContent({ category }: { category: Category }) {
  usePageMeta(categoryMeta(category.slug)!)

  const others = CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 3)

  return (
    <SiteShell>
      <main>
        {/* Intro */}
        <section className="bg-sw-white pb-12 pt-16 md:pb-16 md:pt-24">
          <Container className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <SmartLink
                href="/solutions"
                className="eyebrow text-sw-orange transition-colors hover:text-sw-black"
              >
                Solutions
              </SmartLink>
              <h1 className="track-display mt-5 text-4xl font-bold leading-[1.02] md:text-6xl">
                {category.title}
              </h1>
            </div>
            <p className="self-end text-lg leading-relaxed text-graphite md:col-span-4 md:col-start-9">
              {category.summary}
            </p>
          </Container>
        </section>

        {/* Hero image */}
        <section className="bg-sw-white px-3 md:px-4">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[20px] md:aspect-[21/9] md:rounded-[28px]">
            <img
              src={category.hero.src}
              alt={category.hero.alt}
              className="h-full w-full object-cover"
              style={{ objectPosition: category.hero.position }}
            />
          </div>
        </section>

        {/* Heading, two paragraphs, three features, gallery — copy and images from data/categories. */}
        <section className="bg-sw-white py-20 md:py-28">
          <Container className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <h2 className="track-display text-3xl font-semibold leading-[1.05] md:col-span-5 md:text-4xl">
              {category.heading}
            </h2>
            <div className="space-y-5 md:col-span-6 md:col-start-7">
              {category.paragraphs.map((t) => (
                <p key={t} className="text-lg leading-relaxed text-graphite">
                  {t}
                </p>
              ))}
            </div>
          </Container>

          <Container className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 md:mt-20 md:grid-cols-3">
            {category.features.map((f) => (
              <div key={f.title} className="border-t border-sw-black/15 pt-6">
                <h3 className="track-display text-2xl font-semibold text-sw-black">{f.title}</h3>
                <p className="mt-3 max-w-xs text-lg leading-relaxed text-graphite">{f.body}</p>
              </div>
            ))}
          </Container>

          <Gallery images={category.gallery} />
        </section>

        {/* More solutions */}
        <section className="border-t border-sw-black/10 bg-sw-white py-20 md:py-28">
          <Container>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="track-display max-w-2xl text-3xl font-semibold leading-[1.02] md:text-5xl">
                More solutions
              </h2>
              <ArrowButton href="/solutions" tone="dark">
                All solutions
              </ArrowButton>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-3">
              {others.map((c) => (
                <CategoryCard key={c.slug} c={c} />
              ))}
            </div>
          </Container>
        </section>

        <CtaBand />
      </main>
    </SiteShell>
  )
}
