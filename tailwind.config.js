/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0062E3',
          dark: '#0050BD',
          light: '#EBF3FF',
        },
        navy: {
          DEFAULT: '#0B2240',
          dark: '#07172C',
          soft: '#14325B',
        },
        accent: {
          DEFAULT: '#F56A00',
          hover: '#DC5E00',
          peach: '#FFEFE6',
          peachBorder: '#F7C9AA',
        },
        surface: {
          tint: '#EEF3FA',
          muted: '#E5E9F0',
          border: '#DCE4F0',
        },
        ink: {
          DEFAULT: '#0E1B2E',
          muted: '#526071',
          subtle: '#6E7C8F',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 18px rgba(11, 34, 64, 0.05)',
        cardHover: '0 10px 28px rgba(11, 34, 64, 0.09)',
        soft: '0 2px 10px rgba(11, 34, 64, 0.04)',
      },
    },
  },
  plugins: [],
};
