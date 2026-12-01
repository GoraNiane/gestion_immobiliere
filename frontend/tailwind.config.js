/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          800: '#1e293b',
          900: '#1b263b',
          950: '#0f172a',
        },
        immo: {
          green: '#14a37f',
          lightGreen: '#74ccb3',
          wave: '#74d2f7',
          orange: '#ff7900',
        },
      },
    },
  },
  plugins: [],
};

