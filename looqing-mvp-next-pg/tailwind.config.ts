import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2979FF',
          dark: '#155AD8',
          accent: '#FF9200'
        }
      }
    }
  },
  plugins: []
}
export default config;
