import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0B',
        surface: '#121214',
        gold: {
          DEFAULT: '#C9A84C',
          soft: '#E4CE8A',
        },
        text: '#F5F4F0',
        muted: '#A3A099',
      },
      borderColor: {
        hairline: 'rgba(201,168,76,0.15)',
        glass: 'rgba(255,255,255,0.08)',
      },
      backgroundColor: {
        glass: 'rgba(255,255,255,0.03)',
        'glass-gold': 'rgba(201,168,76,0.05)',
      },
      fontFamily: {
        display: ['var(--font-syne)', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: 'clamp(3rem, 8vw, 7rem)',
        section: 'clamp(2rem, 4vw, 3.5rem)',
        body: 'clamp(1rem, 1.1vw, 1.125rem)',
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
      boxShadow: {
        'inner-glow': 'inset 0 1px 0 0 rgba(255,255,255,0.06)',
        'gold-glow': '0 0 40px -8px rgba(201,168,76,0.35)',
        'card-lift': '0 24px 60px -20px rgba(0,0,0,0.7)',
      },
      backgroundImage: {
        'gold-radial':
          'radial-gradient(ellipse at center, rgba(201,168,76,0.16) 0%, rgba(201,168,76,0.04) 45%, transparent 70%)',
        'gold-line':
          'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        content: '80rem',
      },
    },
  },
  plugins: [],
};

export default config;
