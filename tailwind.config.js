/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#9E7FFF',
        secondary: '#38bdf8',
        accent: '#f472b6',
        background: '#171717',
        surface: '#262626',
        text: '#FFFFFF',
        textSecondary: '#A3A3A3',
        border: '#2F2F2F',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        cursive: ['cursive'],
        fantasy: ['fantasy'],
        monospace: ['monospace'],
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '24px',
        '3xl': '32px',
      },
      boxShadow: {
        'glow-primary': '0 0 15px rgba(158, 127, 255, 0.6)',
        'glow-accent': '0 0 15px rgba(244, 114, 182, 0.6)',
        'surface-light': '0 4px 15px rgba(0, 0, 0, 0.2)',
        'surface-dark': '0 8px 30px rgba(0, 0, 0, 0.4)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, var(--tw-gradient-stops))',
        'gradient-surface': 'linear-gradient(145deg, #262626, #1a1a1a)',
      },
    },
  },
  plugins: [],
}
