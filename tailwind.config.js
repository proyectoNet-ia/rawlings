/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#091324',
          900: '#0F1E36',
          800: '#172C4D',
          700: '#223D66',
        },
        gold: {
          600: '#9E7A35',
          500: '#B89146',
          400: '#CDA95F',
          100: '#F6F0E4',
        },
        surface: '#F8F9FA',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
