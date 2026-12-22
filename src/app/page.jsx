import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import CloudLedgeHero from '@/components/ui/cloud-ledge-hero'
import GamesEasterEgg from './GamesEasterEgg'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
  FacebookIcon,
  SteamIcon,
  CursorIcon,
} from '@/components/SocialIcons'
import {
  ReactIcon,
  NextJSIcon,
  VercelIcon
} from '@/components/icons/TechIcons'
import logoSparksStack from '@/images/logos/sparks-stack.png'
import logoBlueSky from '@/images/logos/blueskyroofing.png'
import logoOmniLocal from '@/images/logos/omnilocal.png'
import logoGGMS from '@/images/logos/ggms.png'
import image1 from '@/images/photos/image-1.jpg'
import image2 from '@/images/photos/image-2.jpg'
import image3 from '@/images/photos/image-3.jpg'
import image4 from '@/images/photos/image-4.jpg'
import image5 from '@/images/photos/image-5.jpg'
import { ProjectCard } from '@/components/ProjectCard'
import { featuredProjects, projects } from '@/data/projects'

function MailIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function BriefcaseIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ArrowDownIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SocialLink({ icon: Icon, ...props }) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  )
}

function Role({ role }) {
  let startLabel =
    typeof role.start === 'string' ? role.start : role.start.label
  let startDate =
    typeof role.start === 'string' ? role.start : role.start.dateTime

  let endLabel = typeof role.end === 'string' ? role.end : role.end.label
  let endDate = typeof role.end === 'string' ? role.end : role.end.dateTime

  return (
    <li className="flex gap-4">
      <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
        <Image src={role.logo} alt="" className="h-7 w-7" unoptimized />
      </div>
      <dl className="flex flex-auto flex-wrap gap-x-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {role.company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-zinc-500 dark:text-zinc-400">
          {role.title}
        </dd>
        <dt className="sr-only">Date</dt>
        <dd
          className="ml-auto text-xs text-zinc-600 dark:text-zinc-300"
          aria-label={`${startLabel} until ${endLabel}`}
        >
          <time dateTime={startDate}>{startLabel}</time>{' '}
          <span aria-hidden="true">—</span>{' '}
          <time dateTime={endDate}>{endLabel}</time>
        </dd>
      </dl>
    </li>
  )
}

function Resume() {
  let resume = [
    {
      company: 'OmniLocal',
      title: 'Co-Founder',
      logo: logoOmniLocal,
      start: '2022',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Sparks Stack',
      title: 'Founder',
      logo: logoSparksStack,
      start: '2023',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Blue Sky Roofing',
      title: 'Technical Support',
      logo: logoBlueSky,
      start: '2022',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'GGMS Media',
      title: 'Sales & Onboarding',
      logo: logoGGMS,
      start: '2020',
      end: '2022',
    },
  ]

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Career</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {resume.map((role, roleIndex) => (
          <Role key={roleIndex} role={role} />
        ))}
      </ol>
      <div className="mt-6">
        <Link
          href="/profilo"
          className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
        >
          View full portfolio
          <ArrowDownIcon className="h-4 w-4 rotate-[-135deg]" />
        </Link>
      </div>
    </div>
  )
}

function Photos() {
  let rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']

  return (
    <div className="mt-16 sm:mt-20">
      <div className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        {[image2, image3, image4].map((image, imageIndex) => (
          <div
            key={image.src}
            className={clsx(
              'relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 sm:w-72 sm:rounded-2xl dark:bg-zinc-800',
              rotations[imageIndex % rotations.length],
            )}
          >
            <Image
              src={image}
              alt=""
              sizes="(min-width: 640px) 18rem, 11rem"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function TechStackPreview() {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Tech Stack</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        The modern web technologies that power my website and projects.
      </p>
      <ol className="mt-6 space-y-4">
        <li className="flex gap-4">
          <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
            <ReactIcon className="h-6 w-6 text-[#61DAFB]" />
          </div>
          <dl className="flex flex-auto flex-wrap gap-x-2">
            <dt className="sr-only">Technology</dt>
            <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
              React
            </dd>
            <dt className="sr-only">Description</dt>
            <dd className="text-xs text-zinc-500 dark:text-zinc-400">
              JavaScript library for building user interfaces
            </dd>
          </dl>
        </li>
        <li className="flex gap-4">
          <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
            <NextJSIcon className="h-6 w-6 text-black dark:text-white" />
          </div>
          <dl className="flex flex-auto flex-wrap gap-x-2">
            <dt className="sr-only">Technology</dt>
            <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Next.js
            </dd>
            <dt className="sr-only">Description</dt>
            <dd className="text-xs text-zinc-500 dark:text-zinc-400">
              React framework for production
            </dd>
          </dl>
        </li>
        <li className="flex gap-4">
          <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
            <VercelIcon className="h-6 w-6 text-black dark:text-white" />
          </div>
          <dl className="flex flex-auto flex-wrap gap-x-2">
            <dt className="sr-only">Technology</dt>
            <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Vercel
            </dd>
            <dt className="sr-only">Description</dt>
            <dd className="text-xs text-zinc-500 dark:text-zinc-400">
              Cloud platform for static sites and Serverless Functions
            </dd>
          </dl>
        </li>
      </ol>
      <div className="mt-6">
        <Link
          href="/tech-stack"
          className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
        >
          View full tech stack
          <ArrowDownIcon className="h-4 w-4 rotate-[-135deg]" />
        </Link>
      </div>
    </div>
  )
}

function FeaturedWork() {
  return (
    <Container className="mt-24 md:mt-28">
      <section aria-labelledby="featured-work-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              id="featured-work-heading"
              className="text-2xl font-bold tracking-tight text-zinc-800 sm:text-3xl dark:text-zinc-100"
            >
              Featured work from Alex Sparks&apos; portfolio
            </h2>
            <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
              Products I&apos;ve founded and sites I&apos;ve built for real businesses.
            </p>
          </div>
          <Link
            href="/profilo"
            className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
          >
            See all {projects.length} projects
            <ArrowDownIcon className="h-4 w-4 rotate-[-135deg]" />
          </Link>
        </div>
        <ul
          role="list"
          className="mt-12 grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featuredProjects.map((project) => (
            <ProjectCard key={project.name} project={project} headingLevel="h3" />
          ))}
        </ul>
      </section>
    </Container>
  )
}

export default async function Home() {
  return (
    <>
      <GamesEasterEgg />
      {/* Pulled up by the header's height so the sky runs behind the nav */}
      <div className="-mt-16">
        <CloudLedgeHero
          height="min(100svh, 900px)"
          eyebrow="Alex Sparks, building from"
          word="Clearwater"
          blurb="Founder and autonomous problem solver. I build software that helps businesses take control of their local online presence."
          ctaLabel="See my work"
          ctaHref="/profilo"
          name="Alex Sparks"
          note="Founder of OmniLocal"
          services={['software', 'local SEO', 'web']}
        />
      </div>
      <Container className="mt-16 sm:mt-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Alex Sparks.
            <span className="block text-zinc-500 dark:text-zinc-400">
              Founder & Autonomous Problem Solver.
            </span>
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            I&apos;m <Link href="/about" className="font-medium text-zinc-900 underline decoration-teal-500 underline-offset-2 transition hover:text-teal-500 dark:text-zinc-100 dark:hover:text-teal-400">Alex Sparks</Link>, an autonomous problem solver, web developer, and the founder of OmniLocal, based in Clearwater, FL, serving businesses throughout Florida.
            OmniLocal is an all-in-one software that helps businesses take control of their local online presence.
            Browse my <Link href="/profilo" className="font-medium text-zinc-900 underline decoration-teal-500 underline-offset-2 transition hover:text-teal-500 dark:text-zinc-100 dark:hover:text-teal-400">portfolio</Link> to see what I&apos;ve built.
          </p>
          <div className="mt-6 flex gap-6">
            <SocialLink href="https://x.com/AlexOmniLocal" aria-label="X" icon={XIcon} />
            <SocialLink
              href="https://www.facebook.com/alex.sparks.96558"
              aria-label="Follow on Facebook"
              icon={FacebookIcon}
            />
            <SocialLink
              href="https://github.com/Sparks727/"
              aria-label="Follow on GitHub"
              icon={GitHubIcon}
            />
            <SocialLink
              href="https://www.linkedin.com/in/alex-sparks-%F0%9F%9A%80-41966a247/"
              aria-label="Follow on LinkedIn"
              icon={LinkedInIcon}
            />
            <SocialLink
              href="https://steamcommunity.com/id/Sparks_up/"
              aria-label="View Steam Profile"
              icon={SteamIcon}
            />
            <SocialLink
              href="https://cursor.com/@sparks"
              aria-label="Follow on Cursor"
              icon={CursorIcon}
            />
          </div>
        </div>
      </Container>
      <Photos />
      <FeaturedWork />
      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
            <TechStackPreview />
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <Resume />
          </div>
        </div>
      </Container>
    </>
  )
}
