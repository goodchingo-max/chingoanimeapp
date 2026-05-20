/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        neon: {
          purple: "#9d4edd",
          blue: "#00d4ff",
          crimson: "#ff003c",
        },
        glass: {
          DEFAULT: "rgba(255, 255, 255, 0.05)",
          border: "rgba(255, 255, 255, 0.1)",
        }
      },
      fontFamily: {
        futuristic: ["Space Grotesk", "sans-serif"],
        anime: ["Orbitron", "sans-serif"],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'slow-zoom': 'slow-zoom 20s ease-in-out infinite alternate',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: 1, filter: 'brightness(1)' },
          '50%': { opacity: 0.7, filter: 'brightness(1.5)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        }
      },
      boxShadow: {
        'neon-purple': '0 0 15px rgba(157, 78, 221, 0.5)',
        'neon-blue': '0 0 15px rgba(0, 212, 255, 0.5)',
        'neon-crimson': '0 0 15px rgba(255, 0, 60, 0.5)',
      }
    },
  },
  plugins: [],
}
