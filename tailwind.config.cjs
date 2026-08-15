/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': '#6F7E4E',
        'primary-terracotta': '#C46A4A',
        'primary-cream': '#FAF5EC',
        'primary-dark': '#4A3428',
        'primary-gold': '#D6A24C',
      }
    },
  },
  plugins: [],
}