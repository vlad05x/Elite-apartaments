import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sand: '#f4e3c1',
        coal: '#1a1a1a',
        gold: '#d4af37',
      },
      fontFamily: {
        inter: ['var(--font-inter)'],
        playfair: ['var(--font-playfair)'],
      },
      boxShadow: {
        elevated: '0 10px 30px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
};

export default config;
