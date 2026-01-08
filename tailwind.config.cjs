/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        border: '#e5e7eb',
        darkBorder: '#2d2f36',
        accent: '#10a37f',
      },
    },
  },
  plugins: [],
};
