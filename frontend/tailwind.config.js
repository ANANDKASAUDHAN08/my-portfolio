/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class', // enable dark mode via class strategy
  theme: {
    extend: {
      colors: {
        brand: {
          100: '#f8a100',
          200: '#8e44ad',
          300: '#c0392b',
        },
        dark: {
          bg: '#0f0f13',
          surface: '#1a1a24',
          border: '#2a2a35'
        }
      },
      fontFamily: {
        hero: ['"Merriweather"', 'serif'],
        heading: ['"Cinzel"', 'serif'],
        logo: ['"Balsamiq Sans"', 'cursive'],
        body: ['"Raleway"', 'sans-serif'],
        mono: ['"Texturina"', 'serif'],
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        scrollDown: 'scrollDown 1.5s ease infinite',
        blink: 'blink 0.7s step-end infinite',
        growBar: 'growBar 1.2s ease forwards',
        slideDown: 'slideDown 0.25s ease',
        slideIn: 'slideIn 0.4s ease',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-30px) scale(1.05)' },
        },
        scrollDown: {
          '0%': { transform: 'translateX(-50%) translateY(0)', opacity: '1' },
          '100%': { transform: 'translateX(-50%) translateY(12px)', opacity: '0' },
        },
        blink: {
          '50%': { opacity: '0' },
        },
        growBar: {
          'from': { width: '0 !important' },
        },
        slideDown: {
          'from': { opacity: '0', transform: 'translateY(-8px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          'from': { transform: 'translateX(120%)', opacity: '0' },
          'to': { transform: 'translateX(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
