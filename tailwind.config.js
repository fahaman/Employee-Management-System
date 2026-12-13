/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgPrimary: '#222831',
        bgSurface: '#393E46',
        accentMuted: '#948979',
        accentLight: '#DFD0B8',
      }
    },
  },
  plugins: [],
}




