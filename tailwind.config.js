/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f8f5ff',
          100: '#f0ebff',
          500: '#6d28d9',
          700: '#5b21b6',
        },
      },
    },
  },
  plugins: [],
}

