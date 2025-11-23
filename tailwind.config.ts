import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        black: 'rgba(25, 25, 25, 1)',
        grey: 'rgba(26, 26, 26, 1)',
        orange: '#FF5F57',
      },
      fontSize: {
        'xs': ['12px', '16px'],
        'sm': ['14px', '20px'],
        'base': ['16px', '24px'],
        'md': ['18px', '28px'],
        'lg': ['20px', '28px'],
        'xl': ['24px', '32px'],
        '2xl': ['32px', '40px'],
        '3xl': ['40px', '48px'],
        '4xl': ['48px', '52px'],
        '5xl': ['56px', '64px'],
        '6xl': ['64px', '72px'],
        '7xl': ['72px', '80px'],
        '8xl': ['88px', '96px'],
      },
      screens: {
        xs: '400px',
      },
    },
  },
  plugins: [],
};

export default config;
