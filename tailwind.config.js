/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F4F5F8',
        surface: '#FFFFFF',
        ink: '#12111A',
        'ink-2': '#6B6A82',
        rule: '#E0DFF0',
        accent: '#3B5BDB',
        'accent-dark': '#2D44A8',
        'accent-bg': '#EEF2FF',
        mission: '#E8590C',
        'mission-bg': '#FFF4EE',
        success: '#2F9E44',
        'success-bg': '#EBFBEE',
        wrong: '#E03131',
        'wrong-bg': '#FFF5F5',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '14px',
        '2xl': '20px',
      },
    },
  },
  plugins: [],
}
