/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        'lab-navy': '#0F172A',
        'shield-blue': '#1D4ED8',
        'immune-teal': '#0D9488',
        'glare-amber': '#D97706',
        'alert-rose': '#E11D48',
      },
    },
  },
  plugins: [],
};
