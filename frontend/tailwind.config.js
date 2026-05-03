/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        surface: '#14141e',
        primary: {
          DEFAULT: '#6366f1',
          hover: '#4f46e5'
        },
        secondary: '#10b981',
        accent: '#f43f5e',
        textPrimary: '#f8fafc',
        textSecondary: '#94a3b8',
        border: '#1e293b'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
