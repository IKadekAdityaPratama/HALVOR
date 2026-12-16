/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0D0D0D',
        charcoal: '#1A1A1A',
        ivory: '#F8F5F0',
        'ivory-card': '#FFFDF9',
        champagne: '#C6A464',
        'champagne-hover': '#AE8C4C',
        'champagne-soft': '#E8DEC7',
        taupe: '#6E675F',
        hairline: '#E6DFD3',
        sage: '#2E5A44',
        ochre: '#9A6B2F',
        burgundy: '#8B2E36',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
