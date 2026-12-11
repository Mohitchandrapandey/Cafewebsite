/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8F5EF',
        cocoa: '#392A23',
        olive: '#777B5B',
        beige: '#E8DFD2',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(57,42,35,0.08)',
        hover: '0 16px 40px rgba(57,42,35,0.14)',
      },
    },
  },
  plugins: [],
}
