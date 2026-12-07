module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef7ee',
          100: '#fdead7',
          200: '#fad1ae',
          300: '#f6ae7a',
          400: '#f18444',
          500: '#ed651c',
          600: '#de4c12',
          700: '#b83811',
          800: '#932e16',
          900: '#772814',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'serif'],
      },
    },
  },
  plugins: [],
};
