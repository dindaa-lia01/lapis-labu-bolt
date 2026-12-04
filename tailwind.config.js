/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        pumpkin: {
          500: '#F97316',
          600: '#EA580C',
        },
        olive: {
          600: '#4D7C0F',
          700: '#3F6212',
        },
      },
    },
  },
  plugins: [],
};
