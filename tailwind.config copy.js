/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  // theme: {
  //   extend: {},
  // },
    theme: {
    extend: {
      colors: {
        primary: {
          brown: '#8B4513',
          dark: '#1a1a1a',
          light: '#f5f5f5'
        }
      },
      fontFamily: {
        arabic: ['Noto Sans Arabic', 'sans-serif'],
        english: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
