import { Fraunces, Manrope } from 'next/font/google'
import { Analytics } from "@vercel/analytics/react"

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { OG_IMAGE, SiteSchema, SITE_URL } from '@/components/StructuredData'

import '@/styles/tailwind.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  style: 'italic',
  axes: ['SOFT', 'WONK', 'opsz'],
  variable: '--font-fraunces',
})

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const viewport = { themeColor: '#0e1526', colorScheme: 'dark' }

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Alex Sparks',
  title: {
    template: '%s - Alex Sparks',
    default: 'Alex Sparks - Founder & Autonomous Problem Solver',
  },
  description:
    'Alex Sparks is an autonomous problem solver, web developer, and the founder of OmniLocal. Based in Clearwater, FL, he builds software that helps businesses take control of their local online presence.',
  keywords: [
    'Alex Sparks',
    'Founder',
    'Autonomous Problem Solver',
    'Entrepreneur',
    'Clearwater',
    'Florida',
    'Local SEO',
    'OmniLocal',
    'Business Software',
    'Digital Marketing',
    'Alex Sparks Portfolio',
    'Alex Sparks Clearwater',
  ],
  authors: [{ name: 'Alex Sparks', url: 'https://alex-sparks.com' }],
  creator: 'Alex Sparks',
  publisher: 'Alex Sparks',
  icons: {
    icon: [
      { url: '/favicon2.ico', type: 'image/x-icon' },
    ],
    apple: [
      { url: '/favicon2.ico', type: 'image/x-icon' },
    ],
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Alex Sparks - Founder & Autonomous Problem Solver',
    description: 'Alex Sparks is an autonomous problem solver, web developer, and the founder of OmniLocal, helping businesses control their local online presence.',
    url: '/',
    siteName: 'Alex Sparks',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Sparks - Founder & Autonomous Problem Solver',
    description: 'Alex Sparks is an autonomous problem solver, web developer, and the founder of OmniLocal.',
    creator: '@AlexOmniLocal',
    images: [OG_IMAGE.url],
  }
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`dark h-full antialiased ${fraunces.variable} ${manrope.variable}`}
    >
      <body className="flex h-full bg-zinc-900 font-sans">
        <SiteSchema />
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
