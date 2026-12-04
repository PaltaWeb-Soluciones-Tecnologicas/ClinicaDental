/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        clinical: {
          blue: '#1D5B9E',
          blueDark: '#154478',
          blueLight: '#EBF3FA',
          mint: '#2D8A6D',
          mintLight: '#E6F5F0',
          coral: '#FF6B4A',
          coralHover: '#E85A3A',
          surface: '#F7F9FC',
          ink: '#1E293B',
        },
      },
      fontFamily: {
        heading: ['Plus\\ Jakarta\\ Sans', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
