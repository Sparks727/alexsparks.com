import { ProjectCard } from '@/components/ProjectCard'
import { SimpleLayout } from '@/components/SimpleLayout'
import { OG_IMAGE, PortfolioSchema } from '@/components/StructuredData'
import { projects } from '@/data/projects'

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
      <PortfolioSchema projects={projects} />
      <SimpleLayout
        word="Work"
        title="Alex Sparks' portfolio: software, sites, and side projects."
        intro="These are the products, websites, and tools I've built or helped grow, from OmniUltra and OmniLocal to sites for local service businesses, real estate teams, and a few fun builds for my own community."
      >
        <ul
          role="list"
          className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </ul>
      </SimpleLayout>
    </>
  )
}
