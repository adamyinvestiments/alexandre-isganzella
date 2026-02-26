/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#f5f5f5',
        accent: {
          light: '#f9d877',
          DEFAULT: '#d4af37', // discreet gold
          dark: '#b08d24'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        script: ['"Great Vibes"', 'cursive'],
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
      },
      transitionTimingFunction: {
        'quintic-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
      }
    },
  },
  plugins: [],
}
