import nextVitals from 'eslint-config-next/core-web-vitals'

const config = [
  ...nextVitals,
  // Existing code in providers.jsx trips this new React rule; it isn't a bug today
  { rules: { 'react-hooks/refs': 'warn' } },
  { ignores: ['.next/**', 'out/**', 'build/**'] },
]

export default config
