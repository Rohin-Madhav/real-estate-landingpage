/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm dark background tones (replaces navy)
        dark: {
          50:  '#f5f0ea',
          100: '#e8ddd3',
          200: '#cdb9a7',
          300: '#b19079',
          400: '#8a6b56',
          500: '#6b5242',
          600: '#503d31',
          700: '#382a21',
          800: '#221912',
          900: '#160f09',
          950: '#1C1108',
        },
        // Cream accent (replaces white)
        cream: {
          50:  '#fdfcf9',
          100: '#faf7f2',
          200: '#f5f0e6',
          300: '#EFEBE0',
          400: '#e5ddd0',
          500: '#d8cfc0',
          600: '#c4b8a6',
          700: '#a89a88',
          800: '#8a7c6c',
          900: '#6e624f',
        },
        // Taupe accent (replaces gold) — centered on #B19079
        taupe: {
          50:  '#f8f4f0',
          100: '#ede5dc',
          200: '#dccaba',
          300: '#C9AD97',
          400: '#C9A990',
          500: '#B19079',
          600: '#96745d',
          700: '#7a5b47',
          800: '#5e4434',
          900: '#432e22',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
