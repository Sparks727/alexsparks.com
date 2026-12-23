import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
  SteamIcon,
  CursorIcon,
} from '@/components/SocialIcons'
import dogImage from '@/images/photos/image-2.jpg'
import familyImage from '@/images/photos/image-3.jpg'
import puppyImage from '@/images/photos/image-4.jpg'
import portraitImage from '@/images/portrait.JPG'
import { OG_IMAGE, ProfilePageSchema } from '@/components/StructuredData'

function SocialLink({ className, href, children, icon: Icon }) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

function Family() {
  return (
    <section aria-labelledby="family-heading" className="mt-24 sm:mt-28">
      <h2
        id="family-heading"
        className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl"
      >
        The crew at home
      </h2>
      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 lg:grid-rows-2">
        <Image
          src={familyImage}
          alt="Alex Sparks with his family in front of a lake"
          sizes="(min-width: 1024px) 42rem, 100vw"
          className="col-span-2 aspect-square h-full w-full rounded-2xl object-cover lg:row-span-2"
        />
        <Image
          src={dogImage}
          alt="Alex Sparks' brindle dog looking off to the side"
          sizes="(min-width: 1024px) 21rem, 50vw"
          className="aspect-square h-full w-full rounded-2xl object-cover"
        />
        <Image
          src={puppyImage}
          alt="Alex Sparks' black and white dog as a puppy"
          sizes="(min-width: 1024px) 21rem, 50vw"
          className="aspect-square h-full w-full rounded-2xl object-cover"
        />
      </div>
    </section>
  )
}

export const metadata = {
  title: {
    absolute: 'About Alex Sparks - Founder, Web Developer & Entrepreneur',
  },
  description:
    'Learn about Alex Sparks, a founder, web developer, and entrepreneur from Clearwater, FL. Discover his journey, expertise in local SEO, and the projects he has built.',
  alternates: { canonical: '/about' },
  openGraph: {
    images: [OG_IMAGE],
    title: {
      absolute: 'About Alex Sparks - Founder, Web Developer & Entrepreneur',
    },
    description:
      'Founder, web developer, and entrepreneur from Clearwater, FL specializing in local SEO and business software.',
    url: '/about',
    type: 'profile',
    firstName: 'Alex',
    lastName: 'Sparks',
  },
}

export default function About() {
  return (
    <>
      <PageBanner word="Hello" />
      <Container className="mt-8 sm:mt-10">
        <ProfilePageSchema />
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
          <div className="lg:pl-20">
            <div className="max-w-xs px-2.5 lg:max-w-none">
              <Image
                src={portraitImage}
                alt="Portrait of Alex Sparks"
                priority
                sizes="(min-width: 1024px) 32rem, 20rem"
                className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
              />
            </div>
          </div>
          <div className="lg:order-first lg:row-span-2">
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
              I&apos;m Alex Sparks, and I&apos;m helping design the future.
            </h1>
            <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
              <p>
                I have a deep passion for technology and a lifelong curiosity
                about how computers tick. My fascination with technology began
                at a young age, fueled by gaming systems like the Nintendo 64
                and Gameboy. In my free time as a kid, I would disassemble and
                help fix Microsoft hardware such as consoles and controllers.
              </p>
              <p>
                I was born in Ohio but Florida has been my home since 1999.
                Living in the Tampa Bay area, I&apos;ve grown up understanding
                the unique needs of local businesses. When I&apos;m not diving
                into the world of technology, I&apos;m planning my next
                adventure. Now a seasoned traveler, I have explored almost 20
                states in the US and ventured abroad to destinations like the
                Netherlands, Germany, and Puerto Rico. At home, I enjoy family
                time with my partner Jordan, son Easton, and our canine
                companions, Balto (a Blue Heeler) and Kylo (a Blue
                Heeler/Staffordshire Terrier mix).
              </p>
              <p>
                Currently, I am building{' '}
                <Link
                  href="https://www.omniultra.com/"
                  className="font-medium text-zinc-900 underline decoration-teal-500 underline-offset-2 transition hover:text-teal-500 dark:text-zinc-100 dark:hover:text-teal-400"
                >
                  OmniUltra
                </Link>
                , an agentic platform for managing your business using AI
                agents. It&apos;s the work I&apos;m most proud of. I&apos;m
                also the co-founder of OmniLocal, the local marketing agency
                that works within OmniUltra.
              </p>
              <p>
                Spearheading the implementation of cutting-edge features for
                businesses of all sizes, I possess a deep understanding of
                emerging business software solutions and extensive experience
                managing diverse marketing advertising systems. My team has
                empowered hundreds of local businesses to thrive by optimizing
                their online presence for customer acquisition through search
                engines and phone calls. Our proven track record of success
                spans various industries including realtors, lawyers,
                contractors, dentists, and more.
              </p>
              <p>
                Want to see the work? Browse{' '}
                <Link
                  href="/profilo"
                  className="font-medium text-zinc-900 underline decoration-teal-500 underline-offset-2 transition hover:text-teal-500 dark:text-zinc-100 dark:hover:text-teal-400"
                >
                  my portfolio
                </Link>{' '}
                for the products and websites I&apos;ve built.
              </p>
            </div>
          </div>
          <div className="lg:pl-20">
            <ul role="list">
              <SocialLink href="https://x.com/AlexOmniLocal" icon={XIcon}>
                Follow on X
              </SocialLink>
              <SocialLink
                href="https://www.facebook.com/alex.sparks.96558"
                icon={FacebookIcon}
                className="mt-4"
              >
                Follow on Facebook
              </SocialLink>
              <SocialLink
                href="https://github.com/Sparks727/"
                icon={GitHubIcon}
                className="mt-4"
              >
                Follow on GitHub
              </SocialLink>
              <SocialLink
                href="https://www.linkedin.com/in/alex-sparks-%F0%9F%9A%80-41966a247/"
                icon={LinkedInIcon}
                className="mt-4"
              >
                Follow on LinkedIn
              </SocialLink>
              <SocialLink
                href="https://steamcommunity.com/id/Sparks_up/"
                icon={SteamIcon}
                className="mt-4"
              >
                View Steam Profile
              </SocialLink>
              <SocialLink
                href="https://cursor.com/@sparks"
                icon={CursorIcon}
                className="mt-4"
              >
                Follow on Cursor
              </SocialLink>
              <SocialLink
                href="mailto:sparksstack@gmail.com"
                icon={MailIcon}
                className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
              >
                sparksstack@gmail.com
              </SocialLink>
            </ul>
          </div>
        </div>
        <Family />
      </Container>
    </>
  )
}
