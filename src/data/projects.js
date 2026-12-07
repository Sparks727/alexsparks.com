import logoOmniLocal from '@/images/logos/omnilocal.png'
import logoGGMS from '@/images/logos/ggms.png'
import logoBlueSkyRoofing from '@/images/logos/blueskyroofing.png'
import logoBusinessLocation from '@/images/logos/businesslocation.png'
import logoSparksStack from '@/images/logos/sparks-stack.png'
import logoSparksPoolServices from '@/images/logos/sparkspoolservices.webp'
import logoTHS from '@/images/logos/thsband.png'
import logoMarkDietel from '@/images/logos/markdietel.png'
import logoBobAndRonna from '@/images/logos/bobandronna.png'
import logoWatters from '@/images/logos/watters.png'
import logoGuttersPlus from '@/images/logos/guttersplus.png'
import logoKaseyPros from '@/images/logos/kaseypros.png'
import logoBelleairBreakers from '@/images/logos/belleair-breakers.png'

export const projects = [
  {
    name: 'OmniLocal',
    featured: true,
    description:
      'We help with Google Local Service Ads, Google Business Profile optimization, Local SEO, SEM/PPC, Reputation management, and Technical education.',
    link: { href: 'https://www.omnilocal.com/', label: 'omnilocal.com' },
    logo: logoOmniLocal,
  },
  {
    name: 'Sparks Pool Services',
    featured: true,
    description:
      'Veteran-owned pool service company delivering crystal clear pools with military precision and integrity. Serving Pinellas County with residential and commercial pool cleaning services.',
    link: { href: 'https://www.sparkspoolservices.com/', label: 'sparkspoolservices.com' },
    logo: logoSparksPoolServices,
  },
  {
    name: 'Blue Sky Roofing',
    featured: true,
    description:
      'We use modern technology to save you money, communicate proactively, and give you an amazing final product.',
    link: { href: 'https://www.blueskyroofing.com/', label: 'blueskyroofing.com' },
    logo: logoBlueSkyRoofing,
  },
  {
    name: 'Sparks Stack',
    featured: true,
    description:
      'Video game tracker and backlog manager. Track every game you\'ve ever played — 4,600+ titles across 30 platforms, from NES to Switch, PlayStation to Xbox.',
    link: { href: 'https://www.sparksstack.com/', label: 'sparksstack.com' },
    logo: logoSparksStack,
  },
  {
    name: 'BusinessLocation',
    featured: true,
    description:
      'Optimal Location to Open a Google Business Profile',
    link: { href: 'https://www.businesslocation.us/', label: 'businesslocation.us' },
    logo: logoBusinessLocation,
  },
  {
    name: 'GGMS',
    description:
      'Follow up system designed for Sierra Interactive platform with video landing pages, automations, action plans, smart filters, tags, and contact templates.',
    link: { href: 'https://www.ggms.com/', label: 'ggms.com' },
    logo: logoGGMS,
  },
  {
    name: 'The Higher Standards',
    description:
      'A band dedicated to creating exceptional music and setting higher standards in the music industry.',
    link: { href: 'https://www.thsband.com/', label: 'thsband.com' },
    logo: logoTHS,
  },
  {
    name: 'Mark Dietel Realty',
    description:
      'Trusted Central Indiana real estate brokerage helping buyers and sellers with proven processes, guaranteed sale programs, and omni marketing.',
    link: { href: 'https://www.markdietel.com/', label: 'markdietel.com' },
    logo: logoMarkDietel,
  },
  {
    name: 'The Bob & Ronna Group',
    description:
      'The #1 real estate team in the Mid-Atlantic, providing high-volume agent opportunities with leads, training, and cutting-edge CRM and marketing tools.',
    link: { href: 'https://www.joinbobandronna.com/', label: 'joinbobandronna.com' },
    logo: logoBobAndRonna,
  },
  {
    name: 'Watters International Realty',
    description:
      'Helping homeowners compare multiple offers and sell with flexible paths—cash offers, investor bids, or traditional listings—with trusted local experts.',
    link: { href: 'https://www.wattersoffers.com/', label: 'wattersoffers.com' },
    logo: logoWatters,
  },
  {
    name: 'Gutters Plus Soffit and Fascia',
    description:
      'Family-owned gutter, soffit, and fascia specialists serving Pinellas County with installations, repairs, cleanouts, and exterior services.',
    link: { href: 'https://www.guttersplusfl.com/', label: 'guttersplusfl.com' },
    logo: logoGuttersPlus,
  },
  {
    name: 'Kasey Pros',
    featured: true,
    description:
      'Blue Sky JobSite Golf League—the official, totally unofficial company leaderboard. Rankings from scoring average and round stats, movement after each outing, and a drag-and-drop team builder with PDF export for Friday matches.',
    link: { href: 'https://kasey-pros.vercel.app/', label: 'kasey-pros.vercel.app' },
    logo: logoKaseyPros,
  },
  {
    name: 'Belleair Breakers',
    description:
      'Post-game snack lineup for the team: one family per game (two for the Jamboree). Parents claim an open slot, pick their player, and see who is still on the roster without a snack day.',
    link: {
      href: 'https://belleair-breakers.vercel.app/',
      label: 'belleair-breakers.vercel.app',
    },
    logo: logoBelleairBreakers,
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
