/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        poleA: {
          DEFAULT: '#0D9488',
          soft: '#CCFBF1',
          pale: '#F0FDFA',
          deep: '#115E59',
        },
        poleB: {
          DEFAULT: '#D97706',
          soft: '#FEF3C7',
          pale: '#FFFBEB',
          deep: '#92400E',
        },
        ink: '#16202A',
        muted: '#5B6B7A',
        canvas: '#F6F8FA',
        line: '#E4E9EE',
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 24, 40, 0.04), 0 8px 24px -12px rgba(16, 24, 40, 0.10)',
        float: '0 12px 40px -16px rgba(16, 24, 40, 0.18)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.35s ease-out both',
      },
    },
  },
  plugins: [],
}
