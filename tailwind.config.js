/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          900: '#0a0a0a',
          800: '#111111',
          700: '#1a1a1a',
        },
        warmwhite: '#F8F5F2',
        gold: {
          DEFAULT: '#C5A059',
          hover: '#d4b16a',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

