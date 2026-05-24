module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        sand: '#F5EBDD',
        beige: '#EDE3D6',
        gold: '#D4AF37',
        'soft-white': '#FAF8F6',
        'desert-rose': '#C9A77C'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif']
      }
    }
  },
  plugins: [],
}
