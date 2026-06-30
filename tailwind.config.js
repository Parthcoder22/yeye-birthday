/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pacifico: ['Pacifico', 'cursive'],
        nunito: ['Nunito', 'sans-serif'],
      },
      colors: {
        'birthday-pink': '#FFC0CB',
        'birthday-deep': '#FF69B4',
        'birthday-rose': '#FF1493',
      },
    },
  },
  plugins: [],
}
