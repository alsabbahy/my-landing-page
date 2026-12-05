// eslint-disable-next-line no-undef
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,css,scss}'],
  theme: {
    extend: {
      colors: {
        // Petrol console palette. Amber = employment spans, lilac = side projects, coral = live/running.
        bg: '#0B2027',
        panel: '#102C35',
        raise: '#163A45',
        line: '#24505C',
        ink: '#E4EFEC',
        muted: '#93B5AF',
        amber: '#F6B04A',
        lilac: '#B9A2FF',
        coral: '#FF7A5C',
      },
      fontFamily: {
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        toast: {
          '0%': {opacity: 0, transform: 'translateY(8px)'},
          '100%': {opacity: 1, transform: 'translateY(0)'},
        },
        live: {
          '0%, 100%': {opacity: 1},
          '50%': {opacity: 0.25},
        },
        caret: {
          '0%, 49%': {opacity: 1},
          '50%, 100%': {opacity: 0},
        },
        line: {
          '0%': {opacity: 0, transform: 'translateX(-4px)'},
          '100%': {opacity: 1, transform: 'translateX(0)'},
        },
      },
      animation: {
        toast: 'toast 180ms ease-out',
        live: 'live 1.6s ease-in-out infinite',
        caret: 'caret 1s steps(1) infinite',
        line: 'line 160ms ease-out both',
      },
    },
  },
  // eslint-disable-next-line no-undef
  plugins: [require('@tailwindcss/forms')],
};
