/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#06131f',
        mint: '#62ead6',
        gold: '#e8bd6f',
      },
    },
  },
  plugins: [],
}
