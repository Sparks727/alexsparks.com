import Link from 'next/link'

import CloudLedgeHero from '@/components/ui/cloud-ledge-hero'
import GamesEasterEgg from './GamesEasterEgg'
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
  FacebookIcon,
  SteamIcon,
  CursorIcon,
} from '@/components/SocialIcons'

function SocialLink({ icon: Icon, ...props }) {
  return (
    <Link
      className="group rounded-full bg-zinc-900/80 p-2.5 ring-1 ring-zinc-100/20 transition duration-300 hover:bg-zinc-800 hover:ring-teal-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
      {...props}
    >
      <Icon className="h-[18px] w-[18px] transition duration-300 group-hover:brightness-125" />
    </Link>
  )
}

function TextLink(props) {
  return (
    <Link
      className="font-medium text-zinc-100 underline decoration-teal-500 underline-offset-2 transition hover:text-teal-400"
      {...props}
    />
  )
}

export default function Home() {
  return (
    <>
      <GamesEasterEgg />
      {/* Pulled up by the header's height so the sky runs behind the nav */}
      <div className="-mt-16">
        <CloudLedgeHero
          height="max(100svh, 42rem)"
          eyebrow="Alex Sparks, building from"
          word="Clearwater"
          ctaLabel="See my work"
          ctaHref="/profilo"
          name="Alex Sparks"
          links={[
            { label: 'About', href: '/about' },
            { label: 'TechStack', href: '/tech-stack' },
            { label: 'Profilo', href: '/profilo' },
            { label: 'Travel', href: '/travel' },
          ]}
          note={`© ${new Date().getFullYear()} Alex Sparks`}
          social={
            <>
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
            </>
          }
        >
          <h1 className="font-display text-xl italic leading-tight tracking-tight text-zinc-100 sm:text-2xl">
            Alex Sparks.{' '}
            <span className="block text-zinc-300">
              Founder & Autonomous Problem Solver.
            </span>
          </h1>
          <p className="cle-blurb">
            I&apos;m <TextLink href="/about">Alex Sparks</TextLink>, an autonomous problem solver, web developer, and the founder of OmniLocal, based in Clearwater, FL, serving businesses throughout Florida.
            OmniLocal is an all-in-one software that helps businesses take control of their local online presence.
            Browse my <TextLink href="/profilo">portfolio</TextLink> to see what I&apos;ve built.
          </p>
        </CloudLedgeHero>
      </div>
    </>
  )
}
