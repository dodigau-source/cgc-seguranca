import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: {
        '2xl': '1200px',
      },
    },
    extend: {
      colors: {
        // Brand palette — navy = trust/security, amber = construction/premium
        ink: {
          DEFAULT: '#0B1626',
          50: '#f3f5f8',
          900: '#0B1626',
          950: '#070E18',
        },
        navy: {
          DEFAULT: '#102841',
          light: '#1B3A5C',
          dark: '#0B1B2E',
        },
        brand: {
          DEFAULT: '#1C5BA6',
          light: '#3B82C4',
          dark: '#14406F',
        },
        amber: {
          brand: '#F5A524',
          dark: '#D98A12',
          light: '#FFC15E',
        },
        whatsapp: {
          DEFAULT: '#25D366',
          dark: '#1EBE5A',
        },
        sand: '#F7F5F1',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'var(--font-inter)', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(11, 22, 38, 0.18)',
        card: '0 18px 50px -20px rgba(11, 22, 38, 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%, 100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out forwards',
        float: 'float 3s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
