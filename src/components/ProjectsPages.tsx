import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'

import { ArrowButton } from '@/components/ui/button-with-icon'
import { SmartLink } from '@/components/ui/smart-link'
import { Container, CtaBand, SiteShell } from '@/components/Sections'
import { PROJECTS, findProject, projectHref } from '@/data/projects'
import type { Project } from '@/data/projects'

/* ------------------------------------------------------------------ */
/*  Shared card — image, sector, title, location                       */
/* ------------------------------------------------------------------ */

function ProjectTile({ p }: { p: Project }) {
  return (
    <SmartLink href={projectHref(p.slug)} className="group block">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl ring-1 ring-sw-black/5">
        <img
          src={p.img}
          alt={p.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <span className="eyebrow mt-4 block text-sw-orange">{p.sector}</span>
      <h3 className="track-display mt-2 text-xl font-medium transition-colors group-hover:text-sw-orange">
        {p.title}
      </h3>
      <p className="mt-1 text-base text-graphite">{p.location}</p>
    </SmartLink>
  )
}

/* ------------------------------------------------------------------ */
/*  /projects — all projects                                           */
/* ------------------------------------------------------------------ */

export function ProjectsIndexPage() {
  useEffect(() => {
    document.title = 'Projects — Spatial Works'
  }, [])

  return (
    <SiteShell>
      <main>
        <section className="bg-sw-white pb-12 pt-16 md:pb-16 md:pt-24">
          <Container>
            <span className="eyebrow text-sw-orange">Projects</span>
            <h1 className="track-display mt-5 max-w-3xl text-4xl font-bold leading-[1.02] md:text-6xl">
              Recent installations across Dublin
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">
              Feature walls, signage and branded interiors for retail,
              hospitality and corporate spaces.
            </p>
          </Container>
        </section>

        <section className="bg-sw-white pb-20 md:pb-28">
          <Container>
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((p) => (
                <ProjectTile key={p.slug} p={p} />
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
/*  /projects/:slug — one case study                                   */
/* ------------------------------------------------------------------ */

export function ProjectPage() {
  const { slug } = useParams()
  const project = findProject(slug)

  useEffect(() => {
    if (project) document.title = `${project.title} — Spatial Works`
  }, [project])

  // Unknown slug: send people to the full list rather than a blank page.
  if (!project) return <Navigate to="/projects" replace />

  const others = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3)

  return (
    <SiteShell>
      <main>
        {/* Intro */}
        <section className="bg-sw-white pb-12 pt-16 md:pb-16 md:pt-24">
          <Container className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <SmartLink
                href="/projects"
                className="eyebrow text-sw-orange transition-colors hover:text-sw-black"
              >
                Projects
              </SmartLink>
              <h1 className="track-display mt-5 text-4xl font-bold leading-[1.02] md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-4 text-lg text-graphite">
                {project.sector} · {project.location}
              </p>
            </div>
            <p className="self-end text-lg leading-relaxed text-graphite md:col-span-4 md:col-start-9">
              {project.summary}
            </p>
          </Container>
        </section>

        {/* Hero image */}
        <section className="bg-sw-white px-3 md:px-4">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[20px] md:aspect-[21/9] md:rounded-[28px]">
            <img src={project.img} alt={project.title} className="h-full w-full object-cover" />
          </div>
        </section>

        {/* PLACEHOLDER — Jonathan's case study copy and photography go here. */}
        <section className="bg-sw-white py-20 md:py-28">
          <Container className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <h2 className="track-display text-3xl font-semibold leading-[1.05] md:col-span-5 md:text-4xl">
              The project
            </h2>
            <div className="rounded-2xl border border-dashed border-sw-black/20 p-8 md:col-span-6 md:col-start-7">
              <span className="eyebrow text-graphite">Content to follow</span>
              <p className="mt-4 text-lg leading-relaxed text-graphite">
                The brief, what we installed and project photography for{' '}
                {project.title} will be added here.
              </p>
            </div>
          </Container>
        </section>

        {/* More projects */}
        <section className="border-t border-sw-black/10 bg-sw-white py-20 md:py-28">
          <Container>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="track-display max-w-2xl text-3xl font-semibold leading-[1.02] md:text-5xl">
                More projects
              </h2>
              <ArrowButton href="/projects" tone="dark">
                All projects
              </ArrowButton>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-3">
              {others.map((p) => (
                <ProjectTile key={p.slug} p={p} />
              ))}
            </div>
          </Container>
        </section>

        <CtaBand />
      </main>
    </SiteShell>
  )
}
