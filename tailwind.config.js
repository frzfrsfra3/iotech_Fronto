/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          brown: '#8B4513', // Brown
          dark: '#4b2616', // Dark background
          light: '#f5f5f5' // Light
        },
        brown: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#bfa094',
          600: '#a18072',
          700: '#8B4513', // Primary brown
          800: '#5D4037', // Dark brown for dropdown
          900: '#3E2723', // Very dark brown
        }
      },
      fontFamily: {
        arabic: ['Noto Sans Arabic', 'Tahoma', 'sans-serif'],
        english: ['Inter', 'Arial', 'sans-serif']
      },
    },
  },
  plugins: [],
}