/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slate: {
          DEFAULT: '#1E242B',
          900: '#141920',
          800: '#1E242B',
          700: '#2A323B',
          600: '#3A4450',
          400: '#6B7684',
          300: '#9AA4B0',
        },
        alabaster: {
          DEFAULT: '#F5F3EE',
          200: '#EDEAE2',
          300: '#E3DFD4',
        },
        forest: {
          DEFAULT: '#1F4E3D',
          600: '#17402F',
          400: '#2E6B53',
        },
        copper: {
          DEFAULT: '#C05621',
          600: '#A04518',
          400: '#D4763F',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
