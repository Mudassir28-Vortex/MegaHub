/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        noor: {
          dark: '#070a13',
          card: '#0d1424',
          panel: '#0b111e',
          border: 'rgba(255, 255, 255, 0.08)',
          emerald: '#10b981',
          gold: '#f59e0b',
          purple: '#8b5cf6',
          cyan: '#06b6d4',
          teal: '#14b8a6',
          muted: '#94a3b8',
        },
        dark: {
          bg: '#070a13',
          sidebar: '#0a0f1d',
          card: '#0d1424',
          border: '#1a243b',
          hover: '#141d33',
          muted: '#8e9bb0',
          accent: '#10b981',
          gold: '#f59e0b',
          purple: '#8b5cf6',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        quran: ['Amiri Quran', 'Amiri', 'Scheherazade New', 'serif'],
        scheherazade: ['Scheherazade New', 'Amiri', 'serif'],
        syne: ['Syne', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        jakarta: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.25s ease-out forwards',
        'slide-up': 'slideUp 0.3s ease-out forwards',
        'twinkle': 'twinkle 4s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: 1, filter: 'drop-shadow(0 0 15px rgba(16, 185, 129, 0.4))' },
          '50%': { opacity: 0.7, filter: 'drop-shadow(0 0 5px rgba(245, 158, 11, 0.2))' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        twinkle: {
          '0%, 100%': { opacity: 0.2, transform: 'scale(0.8)' },
          '50%': { opacity: 0.8, transform: 'scale(1.2)' },
        }
      }
    },
  },
  plugins: [],
}
