/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Alle Farben kommen aus CSS-Variablen (src/index.css), getrennt für Hell und Dunkel.
      colors: {
        canvas: token('canvas'),
        rail: token('rail'),
        surface: token('surface'),
        'surface-2': token('surface-2'),
        track: token('track'),
        ink: token('ink'),
        accent: token('accent'),
        'accent-ink': token('accent-ink'),
        'accent-text': token('accent-text'),
        kraft: token('kraft'),
        dehnen: token('dehnen'),
        cardio: token('cardio'),
        danger: token('danger'),
        'danger-fill': token('danger-fill'),
      },
      fontFamily: {
        sans: ['"Outfit Variable"', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque Variable"', '"Outfit Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
