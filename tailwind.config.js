/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Pluckers brand palette
        brand: {
          blue:       '#0057a4',
          'blue-dark':'#003d75',
          'blue-light':'#1a6dbf',
          yellow:     '#f5c500',
          'yellow-dark': '#d4a800',
          orange:     '#e85d24',
          white:      '#ffffff',
          'off-white':'#f8f7f3',
          'gray-light':'#f0eeea',
          gray:       '#6b6b6b',
          'gray-dark':'#2c2c2a',
          black:      '#111111',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-bebas)', 'Impact', 'sans-serif'],
      },
      animation: {
        'fade-in':    'fadeIn 0.4s ease-in-out',
        'slide-up':   'slideUp 0.5s ease-out',
        'slide-right':'slideRight 0.4s ease-out',
      },
      keyframes: {
        fadeIn:     { '0%': { opacity: '0' },               '100%': { opacity: '1' } },
        slideUp:    { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        slideRight: { '0%': { transform: 'translateX(-20px)', opacity: '0' }, '100%': { transform: 'translateX(0)', opacity: '1' } },
      },
      boxShadow: {
        'card':  '0 2px 12px rgba(0,0,0,0.08)',
        'card-hover': '0 6px 24px rgba(0,0,0,0.14)',
        'nav':   '0 2px 16px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
