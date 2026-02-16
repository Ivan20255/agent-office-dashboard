/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        office: {
          floor: '#2a2a2a',
          carpet: '#1f1f1f',
          desk: '#8b6914',
          deskDark: '#6b5110',
          wall: '#3a3a3a',
        },
        agent: {
          idle: '#6b7280',
          working: '#3b82f6',
          completed: '#22c55e',
          error: '#ef4444',
          meeting: '#a855f7',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'typing': 'typing 1s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px currentColor' },
          '100%': { boxShadow: '0 0 20px currentColor, 0 0 40px currentColor' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        typing: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.3 },
        },
      }
    },
  },
  plugins: [],
}
