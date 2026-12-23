import Image from 'next/image'

import { ProjectCard } from '@/components/ProjectCard'
import { SimpleLayout } from '@/components/SimpleLayout'
import { OG_IMAGE, PortfolioSchema } from '@/components/StructuredData'
import { omniUltra, projects } from '@/data/projects'

export const metadata = {
  title: { absolute: 'Alex Sparks Portfolio - Software & Web Development Projects' },
  description:
    "Alex Sparks' portfolio of software, web development, and local marketing projects, including OmniUltra, OmniLocal, Sparks Stack, Sparks Pool Services, Blue Sky Roofing, and BusinessLocation.",
  alternates: { canonical: '/profilo' },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Alex Sparks Portfolio',
    description:
      'Software, web development, and local marketing projects built by Alex Sparks.',
    url: '/profilo',
  },
}

export default function Profilo() {
  return (
    <>
      <PortfolioSchema projects={[omniUltra, ...projects]} />
      <SimpleLayout
        word="Work"
        title="Alex Sparks' portfolio: software, sites, and side projects."
        intro="These are the products, websites, and tools I've built or helped grow, from OmniUltra and OmniLocal to sites for local service businesses, real estate teams, and a few fun builds for my own community."
      >
        <section
          id="omniultra"
          aria-labelledby="omniultra-heading"
          className="scroll-mt-24 rounded-3xl bg-black/40 p-7 ring-1 ring-zinc-100/15 sm:p-12"
        >
          <h2
            id="omniultra-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
          >
            Work completed for OmniUltra
          </h2>
          <Image
            src={omniUltra.logo}
            alt="OmniUltra"
            unoptimized
            className="mt-10 h-auto w-64 sm:w-96"
          />
          <p className="mt-8 max-w-2xl text-lg text-zinc-300">
            {omniUltra.description}
          </p>
          <a
            href={omniUltra.link.href}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-teal-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            Visit {omniUltra.link.label}
          </a>
          <ul
            role="list"
            className="mt-12 grid grid-cols-1 gap-x-12 gap-y-8 border-t border-zinc-100/15 pt-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {omniUltra.features.map((feature) => (
              <li key={feature.name}>
                <h3 className="text-base font-semibold text-zinc-100">
                  {feature.name}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <h2 className="mt-20 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
          OmniLocal and other projects
        </h2>
        <ul
          role="list"
          className="mt-12 grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} headingLevel="h3" />
          ))}
        </ul>
      </SimpleLayout>
    </>
  )
}
