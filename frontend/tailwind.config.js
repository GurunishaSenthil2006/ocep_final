/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1E3A8A', light: '#3B82F6', dark: '#1e3a8a' },
        accent: '#22D3EE',
      }
    }
  },
  plugins: []
}
