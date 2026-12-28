/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FBF8F3',
          100: '#F4EDE2',
          200: '#E8DDD0',
          300: '#D8C7B3',
        },
        espresso: {
          500: '#6F5342',
          600: '#5A4133',
          700: '#463024',
          800: '#332219',
          900: '#261811',
          950: '#1B110C',
        },
        olive: {
          50: '#EFF2EA',
          100: '#E0E5D6',
          500: '#697454',
          600: '#566043',
          700: '#444C34',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 32px -12px rgba(27, 17, 12, 0.12)',
        elevated: '0 24px 60px -18px rgba(27, 17, 12, 0.22)',
      },
    },
  },
  plugins: [],
};
