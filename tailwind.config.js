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
        cinema: {
          950: '#030305',
          900: '#07070a',
          850: '#0d0d12',
          800: '#13131a',
          750: '#1a1a24',
          700: '#232330',
        },
        violet: {
          neon: '#a855f7',
          glow: '#9333ea',
          bright: '#c084fc',
          deep: '#6b21a8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'neon-violet': '0 0 20px -2px rgba(168, 85, 247, 0.4)',
        'neon-violet-lg': '0 0 35px -5px rgba(168, 85, 247, 0.5)',
        'cinema-card': '0 10px 30px -10px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
