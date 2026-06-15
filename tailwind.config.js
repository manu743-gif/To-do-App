/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#4f46e5', // Indigo 600
        primaryHover: '#4338ca', // Indigo 700
        accent: '#10b981', // Emerald 500
        background: '#f8fafc', // Slate 50
      }
    },
  },
  plugins: [],
}
