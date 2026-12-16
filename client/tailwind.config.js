/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF4FB',
          100: '#D8E5F5',
          200: '#B5CEEC',
          500: '#1D4E89',
          700: '#13315C',
          800: '#0F2A4D',
          900: '#0B2545',
          950: '#07182E',
        },
        gold: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(11, 37, 69, 0.08)',
        elevated: '0 14px 36px -8px rgba(11, 37, 69, 0.14)',
      },
    },
  },
  plugins: [],
};
