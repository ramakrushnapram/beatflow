/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // BeatFlow color palette
        'bf-black': '#0a0a0a',
        'bf-dark': '#121212',
        'bf-purple-dark': '#1a1025',
        'bf-purple': '#6b21a8',
        'bf-purple-light': '#a855f7',
        'bf-blue': '#0ea5e9',
        'bf-blue-glow': '#38bdf8',
        'bf-pink': '#ec4899',
        'bf-pink-light': '#f472b6',
        'bf-glass': 'rgba(255, 255, 255, 0.05)',
        'bf-glass-hover': 'rgba(255, 255, 255, 0.1)',
        'bf-border': 'rgba(255, 255, 255, 0.1)',
      },
      boxShadow: {
        'glow-purple': '0 0 20px rgba(107, 33, 168, 0.5)',
        'glow-blue': '0 0 20px rgba(14, 165, 233, 0.5)',
        'glow-pink': '0 0 20px rgba(236, 72, 153, 0.5)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backdropBlur: {
        'glass': '10px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
