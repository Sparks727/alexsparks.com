import nextMDX from '@next/mdx'

const securityHeaders = [
  // Stop other sites from showing this one inside their pages
  {
    key: 'Content-Security-Policy',
    value:
      "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  transpilePackages: ['react-simple-maps'],
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  async redirects() {
    return [
      {
        source: '/tech-stack',
        destination: '/tools',
        permanent: true,
      },
      {
        source: '/career',
        destination: '/profilo',
        permanent: true,
      },
      {
        source: '/alex-sparks',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/alex-sparks-florida',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/alex-sparks-tampa',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/alex-sparks-clearwater',
        destination: '/about',
        permanent: true,
      },
    ]
  },
}

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    // Plugins are named as strings because Turbopack can't take functions
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: ['@mapbox/rehype-prism'],
  },
})

export default withMDX(nextConfig)
