/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary': '#7DD3FC',
        'light-secondary': '#CBD5E1',
        'secondary': '#111827',
        'dark-secondary': '#0f1723',
        'light-aqua': '#1f2933',
        'aqua': '#0D1318',
        'dark-aqua': '#0b0f14',
      },
    },
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
  },
  plugins: [],
};
