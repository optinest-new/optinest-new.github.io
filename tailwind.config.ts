import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Helvetica Neue"', '"Segoe UI"', 'Arial', 'system-ui', '-apple-system', 'sans-serif']
      },
      colors: {
        ink: '#1d2745',
        body: '#5f6781',
        soft: '#f2f4fb',
        line: '#e3e7f2',
        primary: '#1f6fff',
        primaryDark: '#0f57d8'
      },
      boxShadow: {
        card: '0 10px 28px rgba(17, 28, 68, 0.08)'
      },
      borderRadius: {
        xl2: '18px'
      }
    }
  },
  plugins: []
};

export default config;
