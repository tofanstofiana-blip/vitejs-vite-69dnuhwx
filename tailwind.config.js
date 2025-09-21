/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // <= penting supaya toggle bekerja
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        card: {
          DEFAULT: '#ffffff',
          dark: '#0b0b0d',
        },
        border: {
          DEFAULT: '#e5e7eb',
          dark: '#222327',
        },
      },
      boxShadow: {
        card: '0 4px 14px rgba(0,0,0,0.05)',
        'card-dark': '0 4px 14px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
};
