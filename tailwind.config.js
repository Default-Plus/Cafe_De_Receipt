/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        receipt: ['var(--font-space-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        editorial: ['var(--font-cormorant)', 'var(--font-gowun-batang)', 'Georgia', 'serif'],
        serifKr: ['var(--font-gowun-batang)', 'Georgia', 'serif'],
      },
      colors: {
        linen: {
          50: '#FAF7F1',
          100: '#F1ECE2',
          200: '#E6DFD2',
          300: '#D7CEC0',
        },
        espresso: {
          900: '#1C1917',
          800: '#2C2621',
          700: '#4A423A',
          500: '#786E62',
          400: '#8C8275',
        },
        crema: '#8C6239',
      },
    },
  },
  plugins: [],
};