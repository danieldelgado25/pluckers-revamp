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
        brand: {
          blue:        '#0057a4',
          'blue-dark': '#003d75',
          'blue-light':'#1a6dbf',
          'blue-deep': '#001f3f',
          yellow:      '#f5c500',
          'yellow-dark': '#d4a800',
          'yellow-light': '#ffd84d',
          orange:      '#e85d24',
          'orange-dark':'#c44a18',
          red:         '#c2272d',
          white:       '#ffffff',
          'off-white': '#f8f7f3',
          cream:       '#f5f0e6',
          'cream-dark':'#ebe3d0',
          'gray-light':'#f0eeea',
          gray:        '#6b6b6b',
          'gray-dark': '#2c2c2a',
          black:       '#111111',
        },
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-bowlby)', 'Impact', 'sans-serif'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
      },
      animation: {
        'fade-in':     'fadeIn 0.4s ease-in-out',
        'slide-up':    'slideUp 0.5s ease-out',
        'slide-right': 'slideRight 0.4s ease-out',
        'slide-down':  'slideDown 0.25s ease-out',
        'pop-in':      'popIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'shimmer':     'shimmer 2.4s linear infinite',
      },
      keyframes: {
        fadeIn:     { '0%': { opacity: '0' },               '100%': { opacity: '1' } },
        slideUp:    { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        slideRight: { '0%': { transform: 'translateX(-20px)', opacity: '0' }, '100%': { transform: 'translateX(0)', opacity: '1' } },
        slideDown:  { '0%': { transform: 'translateY(-8px)',  opacity: '0' }, '100%': { transform: 'translateY(0)',  opacity: '1' } },
        popIn:      { '0%': { transform: 'scale(0.92)',       opacity: '0' }, '100%': { transform: 'scale(1)',       opacity: '1' } },
        shimmer:    { '0%': { backgroundPosition: '-400px 0' }, '100%': { backgroundPosition: '400px 0' } },
      },
      boxShadow: {
        'card':        '0 2px 12px rgba(0, 0, 0, 0.08)',
        'card-hover':  '0 12px 30px rgba(0, 0, 0, 0.14)',
        'card-lift':   '0 20px 40px -8px rgba(0, 0, 0, 0.18)',
        'nav':         '0 4px 20px rgba(0, 31, 63, 0.18)',
        'chip':        '0 6px 18px -4px rgba(0, 0, 0, 0.18)',
        'pill-yellow': '0 8px 24px -4px rgba(245, 197, 0, 0.45)',
        'pill-blue':   '0 8px 24px -4px rgba(0, 87, 164, 0.45)',
        'inset-line':  'inset 0 -3px 0 0 rgba(245, 197, 0, 0.9)',
      },
      backgroundImage: {
        'cream-speckle':
          "radial-gradient(circle at 20% 30%, rgba(245, 197, 0, 0.08) 0px, transparent 3px), radial-gradient(circle at 70% 80%, rgba(232, 93, 36, 0.07) 0px, transparent 4px), radial-gradient(circle at 40% 60%, rgba(0, 87, 164, 0.06) 0px, transparent 2px)",
        'yellow-grain':
          "radial-gradient(circle at 25% 35%, rgba(0, 0, 0, 0.05) 0px, transparent 2px), radial-gradient(circle at 75% 65%, rgba(0, 0, 0, 0.04) 0px, transparent 2px), radial-gradient(circle at 50% 50%, rgba(255, 216, 77, 0.4) 0%, transparent 70%)",
      },
      backgroundSize: {
        'speckle': '180px 180px',
      },
      transitionTimingFunction: {
        'bounce-soft': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
