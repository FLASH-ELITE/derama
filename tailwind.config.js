/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FBF9F5',
          100: '#F7F4EF',
          200: '#EAE2D6',
          300: '#D9CBB8',
          400: '#F7D2A7',
          500: '#E8B978',
        },
        charcoal: {
          50: '#F4F6FB',
          100: '#E2E8F0',
          200: '#CBD5E1',
          300: '#94A3B8',
          400: '#475569',
          500: '#334155',
          600: '#1E293B',
          700: '#0F172A',
          800: '#0B1120',
          900: '#070B16',
        },
        rose: {
          50: '#FBF6EC',
          100: '#F4E9D2',
          200: '#E8D2A8',
          300: '#DCC088',
          400: '#D4AF37',
          500: '#C5A059',
          600: '#A8843B',
          700: '#8A6A2C',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest2: '0.35em',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(15, 23, 42, 0.08)',
        'soft-lg': '0 24px 60px -18px rgba(15, 23, 42, 0.14)',
        glow: '0 0 0 1px rgba(212, 175, 55, 0.25), 0 8px 30px -6px rgba(212, 175, 55, 0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 1s ease both',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
