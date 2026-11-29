/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        surface: {
          1: '#F8FAFC',
          2: '#F1F5F9',
          3: '#E2E8F0',
        },
        line: {
          DEFAULT: '#E2E8F0',
          strong: '#CBD5E1',
        },
        ink: {
          primary: '#0F172A',
          secondary: '#475569',
          muted: '#526075',
        },
        teal: {
          DEFAULT: '#14B8A6',
          hover: '#0D9488',
          text: '#0F766E',
          subtle: '#F0FDFA',
          border: '#99F6E4',
        },
        saffron: {
          DEFAULT: '#F2B134',
          hover: '#DFA024',
          text: '#9A6700',
          subtle: '#FEF9E7',
          ink: '#0F172A',
        },
        danger: '#DC2626',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'sans-serif'],
      },
      keyframes: {
        heroEnter: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        dataFlow: {
          '0%': { strokeDashoffset: '48' },
          '100%': { strokeDashoffset: '0' },
        },
        corePulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.45' },
          '50%': { transform: 'scale(1.08)', opacity: '0.15' },
        },
      },
      animation: {
        'hero-enter': 'heroEnter 0.55s ease-out forwards',
        'data-flow': 'dataFlow 2.4s linear infinite',
        'data-flow-slow': 'dataFlow 3.2s linear infinite',
        'core-pulse': 'corePulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};