export const SITE_URL = 'https://alex-sparks.com'
export const PERSON_ID = `${SITE_URL}/#person`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Alex Sparks - Founder & Autonomous Problem Solver',
}

export const SOCIAL_PROFILES = [
  'https://x.com/AlexOmniLocal',
  'https://www.facebook.com/alex.sparks.96558',
  'https://github.com/Sparks727/',
  'https://www.linkedin.com/in/alex-sparks-%F0%9F%9A%80-41966a247/',
  'https://steamcommunity.com/id/Sparks_up/',
  'https://cursor.com/@sparks',
]

export function StructuredData({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

// Site-wide entity graph: one Person (Alex Sparks) and the WebSite he owns.
// Every other page references the Person by @id so search engines treat
// alex-sparks.com as the canonical source of truth for "Alex Sparks".
export function SiteSchema() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Alex Sparks',
        url: SITE_URL,
        image: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/alex-sparks.jpg`,
          caption: 'Alex Sparks',
        },
        jobTitle: 'Founder & Autonomous Problem Solver',
        description:
          'Alex Sparks is an autonomous problem solver, web developer, and the co-founder of OmniUltra, an agentic platform for managing your business using AI agents. He is based in Clearwater, Florida.',
        worksFor: [
          {
            '@type': 'Organization',
            name: 'OmniUltra',
            url: 'https://www.omniultra.com/',
          },
          {
            '@type': 'Organization',
            name: 'OmniLocal',
            url: 'https://www.omnilocal.com/',
          },
        ],
        homeLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Clearwater',
            addressRegion: 'FL',
            addressCountry: 'US',
          },
        },
        knowsAbout: [
          'Web Development',
          'Next.js',
          'React',
          'AI Agents',
          'Local SEO',
          'Google Business Profile',
          'Digital Marketing',
          'Business Software',
          'Entrepreneurship',
        ],
        sameAs: SOCIAL_PROFILES,
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: 'Alex Sparks',
        alternateName: ['alex-sparks.com', 'Alex Sparks Portfolio'],
        inLanguage: 'en-US',
        publisher: { '@id': PERSON_ID },
        author: { '@id': PERSON_ID },
      },
    ],
  }

  return <StructuredData data={graph} />
}

// The /about page is Alex's profile page; this is the signal Google uses
// for person-name queries.
export function ProfilePageSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/about#profilepage`,
    url: `${SITE_URL}/about`,
    name: 'About Alex Sparks',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  }

  return <StructuredData data={data} />
}

export function PortfolioSchema({ projects }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/profilo#portfolio`,
    url: `${SITE_URL}/profilo`,
    name: 'Alex Sparks Portfolio',
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.name,
          description: project.description,
          url: project.link.href,
          creator: { '@id': PERSON_ID },
        },
      })),
    },
  }

  return <StructuredData data={data} />
}
