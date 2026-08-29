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
        nova: {
          bg: '#030712',
          abyss: '#02040a',
          surface: '#070d1f',
          card: '#0c152e',
          cardHover: '#111e40',
          panel: '#091024',
          border: 'rgba(255, 255, 255, 0.08)',
          borderGlow: 'rgba(56, 189, 248, 0.3)',
          cyan: '#22d3ee',
          blue: '#3b82f6',
          indigo: '#6366f1',
          purple: '#8b5cf6',
          violet: '#a855f7',
          pink: '#ec4899',
          emerald: '#10b981',
          muted: '#94a3b8',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        jakarta: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'orb-pulse': 'orbPulse 6s ease-in-out infinite',
        'orb-spin': 'orbSpin 24s linear infinite',
        'orb-spin-reverse': 'orbSpinReverse 20s linear infinite',
        'ring-expand': 'ringExpand 4s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'ring-expand-delayed': 'ringExpand 4s cubic-bezier(0.4, 0, 0.2, 1) infinite 2s',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'float-delayed': 'floatSlow 6s ease-in-out infinite 2.5s',
        'beam-sweep': 'beamSweep 8s ease-in-out infinite',
        'border-flow': 'borderFlow 4s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        orbPulse: {
          '0%, 100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 35px rgba(56, 189, 248, 0.5)) drop-shadow(0 0 70px rgba(139, 92, 246, 0.35))' },
          '50%': { transform: 'scale(1.06)', filter: 'drop-shadow(0 0 55px rgba(56, 189, 248, 0.75)) drop-shadow(0 0 100px rgba(168, 85, 247, 0.55))' },
        },
        orbSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        orbSpinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        ringExpand: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        beamSweep: {
          '0%, 100%': { transform: 'translateX(-100%) rotate(45deg)' },
          '50%': { transform: 'translateX(200%) rotate(45deg)' },
        },
        borderFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.85' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
