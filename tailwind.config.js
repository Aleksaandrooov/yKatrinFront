/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  plugins: [require('tailwindcss-primeui')],
  theme: {
    extend: {
      colors: {
        accent: 'hsl(var(--accent-foreground))',
        accentBg: 'hsl(var(--accent))',
      },
    },
  },
  plugins: [],
}
