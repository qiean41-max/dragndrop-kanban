/** @type {import('tailwindcss').Config} */

const colors = require('tailwindcss/colors')

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary-light': '#1769aa',  // Light Mode
        'secondary-light': '#2196f3', 
        'third-light': '#4dabf5',
        'pages-light': '#f3f4f6',
        'primary-dark': '#202225',  // Dark Mode
        'secondary-dark': '#25272A',
        'pages-dark': '#2b2d30',
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar'),
  ],
};

