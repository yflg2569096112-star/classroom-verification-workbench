/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: 'hsl(210 20% 98%)',
        surface: 'hsl(0 0% 100%)',
        main: 'hsl(215 25% 15%)',
        muted: 'hsl(215 15% 45%)',
        line: 'hsl(210 15% 90%)',
        primary: {
          DEFAULT: 'hsl(205 85% 45%)',
          soft: 'hsl(205 85% 95%)',
          dark: 'hsl(205 85% 20%)',
        },
        success: 'hsl(145 65% 48%)',
        warning: 'hsl(35 85% 55%)',
        danger: 'hsl(0 75% 55%)',
        purple: 'hsl(270 60% 55%)',
      },
      boxShadow: {
        soft: '0 12px 30px rgb(15 23 42 / 0.08)',
      },
    },
  },
  plugins: [],
}
