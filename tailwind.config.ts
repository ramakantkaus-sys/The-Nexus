import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-base':     '#07070F',
        'bg-elevated': '#0D0D1A',
        'bg-overlay':  '#131325',
        'cyan': {
          200: '#6EE7F7',
          300: '#22D3EE',
          400: '#06B6D4',
          500: '#0891B2',
        },
        'violet': {
          200: '#C084FC',
          400: '#8B3FF7',
          500: '#7C3AED',
        },
        'ember': {
          400: '#FF8C3B',
          500: '#E86B20',
        },
        'text': {
          primary:   '#F0F4FF',
          secondary: '#8B91AA',
          tertiary:  '#4A4F66',
        },
      },
      fontFamily: {
        display: ['Clash Display', 'sans-serif'],
        serif:   ['Instrument Serif', 'serif'],
        mono:    ['Geist Mono', 'monospace'],
        body:    ['Satoshi', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6EE7F7 0%, #8B3FF7 50%, #FF8C3B 100%)',
        'gradient-cyan':    'linear-gradient(135deg, #6EE7F7 0%, #22D3EE 100%)',
        'gradient-violet':  'linear-gradient(135deg, #8B3FF7 0%, #6D28D9 100%)',
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
        'orb-drift': 'orb-drift 12s ease-in-out infinite alternate',
        'fade-up': 'fade-up 0.5s var(--ease-out) forwards',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(32px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
