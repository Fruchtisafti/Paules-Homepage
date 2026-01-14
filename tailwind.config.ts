import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warme, küstennahe Farben für Föhr-Feeling
        sand: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#e8dfd0',
          300: '#d9c9b0',
          400: '#c4a882',
          500: '#b08d5b',
          600: '#9a7548',
          700: '#7d5d3b',
          800: '#674d34',
          900: '#56412e',
        },
        meer: {
          50: '#f0f7f9',
          100: '#d9eef3',
          200: '#b7dde8',
          300: '#85c4d6',
          400: '#4da3bc',
          500: '#3587a0',
          600: '#2e6d85',
          700: '#2b5a6d',
          800: '#2a4b5a',
          900: '#27404d',
        },
        dunkel: {
          800: '#1e2a32',
          900: '#151e24',
        }
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
