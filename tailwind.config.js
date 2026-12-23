const typographyPlugin = require('@tailwindcss/typography')

const typographyStyles = require('./typography')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'selector',
  plugins: [typographyPlugin],
  theme: {
    extend: {
      // Tablets get the phone layout, so `lg` also skips the largest iPads held
      // upright (the hero does the same in cloud-ledge-hero.tsx).
      screens: {
        lg: {
          raw: '(min-width: 1041px), (min-width: 1024px) and (orientation: landscape)',
        },
      },
      // Night-sky theme taken from the homepage hero. The site is written in
      // `zinc` and `teal`, so those two scales are remapped instead of renaming
      // every class: zinc runs warm cream to midnight navy, teal is lamp amber.
      colors: {
        zinc: {
          50: '#faf6ee',
          100: '#efe7d8',
          200: '#e0d8ca',
          300: '#cbc5bc',
          400: '#adacb0',
          500: '#858b9e',
          600: '#4b5672',
          700: '#2f3b59',
          800: '#1c2740',
          900: '#0e1526',
          950: '#090e1b',
        },
        teal: {
          50: '#fff6e8',
          100: '#ffeacb',
          200: '#ffdfb0',
          300: '#ffd9a6',
          400: '#ffc480',
          500: '#ffb866',
          600: '#e39a45',
          700: '#b87428',
          800: '#7d4e1a',
          900: '#4a2f12',
          950: '#2b1b0a',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
    fontSize: {
      xs: ['0.8125rem', { lineHeight: '1.5rem' }],
      sm: ['0.875rem', { lineHeight: '1.5rem' }],
      base: ['1rem', { lineHeight: '1.75rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '2rem' }],
      '2xl': ['1.5rem', { lineHeight: '2rem' }],
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      '4xl': ['2rem', { lineHeight: '2.5rem' }],
      '5xl': ['3rem', { lineHeight: '3.5rem' }],
      '6xl': ['3.75rem', { lineHeight: '1' }],
      '7xl': ['4.5rem', { lineHeight: '1' }],
      '8xl': ['6rem', { lineHeight: '1' }],
      '9xl': ['8rem', { lineHeight: '1' }],
    },
    typography: typographyStyles,
  },
}
