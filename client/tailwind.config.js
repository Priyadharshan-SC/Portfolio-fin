/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        skycanvas: '#70B6DC',
        skydeep: '#539EC8',
        skylight: '#9CD2EE',
        acid: '#BAFF2D',
        ink: '#15171C',
        slateink: '#4A515B',
        paperwhite: '#FFFFFF',
        creamdrawer: '#F2E5CF',
        wood: '#B89167',
        wooddark: '#8C6743',
      },
      fontFamily: {
        serif: ['Fraunces', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
