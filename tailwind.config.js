/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8EF',
        flour: '#FBF0DF',
        cocoa: {
          DEFAULT: '#3B2621',
          50: '#F1E7E1',
          100: '#DDC6BA',
          400: '#7A4B3A',
          600: '#3B2621',
          700: '#2C1B17',
          900: '#1C110E',
        },
        caramel: {
          DEFAULT: '#C1682F',
          light: '#DB8A50',
          dark: '#9C4E20',
        },
        wheat: {
          DEFAULT: '#E8B84B',
          light: '#F3D48A',
          dark: '#C4962F',
        },
        blush: '#F0AFA0',
        crust: '#2C1B17',
        oven: '#150C0A',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Nunito Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(59, 38, 33, 0.28)',
        glass: '0 8px 32px 0 rgba(59, 38, 33, 0.18)',
        goldGlow: '0 0 0 1px rgba(232,184,75,0.45), 0 10px 26px -8px rgba(232,184,75,0.4)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(4deg)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.6s ease forwards',
        shimmer: 'shimmer 2s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
}
