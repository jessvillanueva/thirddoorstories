import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050608',         // dark page background
        charcoal: '#0D1015',           // darker section / hero background
        offwhite: '#F5F5F0',           // light accents
        primary: '#D4A574',            // gold accent
        'text-primary': '#F8F9FA',     // main text on dark
        'text-secondary': '#A0A3B1',   // muted text on dark
        border: '#2A2E3A',             // subtle borders
      },
    },
  },
  plugins: [],
};

export default config;
