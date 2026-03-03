import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#059669',
        secondary: '#F59E0B',
      },
      borderRadius: {
        custom: '12px',
      },
    },
  },
  
  plugins: [],
}
export default config
