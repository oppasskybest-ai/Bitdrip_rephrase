import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#2D3A5C',
          light: '#3a4f7a',
          active: '#1E3A58',
          deep: '#1a2540',
        },
        brand: {
          start: '#5B6FBF',
          end: '#7BB3E8',
        },
        logo: {
          top: '#5BBFF0',
          bottom: '#2B5FD9',
        },
        btc: '#F7931A',
        surface: '#f0f4fb',
        card: '#f5f8fe',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'sans-serif'],
        syne: ['var(--font-syne)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-btn': 'linear-gradient(to right, #5B6FBF, #7BB3E8)',
        'gradient-bg': 'linear-gradient(145deg, #ffffff 0%, #e8eef8 50%, #c8d8f0 100%)',
        'gradient-logo': 'linear-gradient(180deg, #5BBFF0 0%, #2B5FD9 100%)',
      },
    },
  },
  plugins: [],
}
export default config