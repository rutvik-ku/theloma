/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F4EFE6',
        alabaster: '#FAF7F2',
        'beverages-bg': '#EAE0D5',
        terracotta: '#B85A3A',
        'terracotta-deep': '#9E3C2B',
        sage: '#5D6B52',
        'sage-soft': '#DDE3D7',
        espresso: '#1F1B18',
        'charcoal-olive': '#2A2A27',
        bronze: '#C29B6B',
        'bronze-light': '#D7B48A',
        'ink-dark': '#241F1C',
        'ink-muted': '#6B6158',
        'ink-cream': '#F7F1E8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        wordmark: ['"Montserrat"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: {
        wordmark: '0.28em',
        eyebrow: '0.22em',
      },
      transitionTimingFunction: {
        ceramic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
