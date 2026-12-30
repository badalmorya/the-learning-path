/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1B3B31',
          deep: '#132A23',
          light: '#295447',
          muted: '#48685E',
        },
        parchment: {
          DEFAULT: '#FAF9F6',
          warm: '#F2F1EC',
          card: '#FFFFFF',
          border: '#E5E3DC',
        },
        emeraldMint: {
          DEFAULT: '#B5DBC8',
          deep: '#1F5240',
          soft: '#ECF3EF',
          glow: '#CBE6D8',
        },
        editorialRed: {
          DEFAULT: '#9E2A2B',
          deep: '#7E1E1F',
          soft: '#F8ECEC',
        },
        storyAmber: {
          DEFAULT: '#CFA263',
          deep: '#85551C',
          soft: '#F7F1E7',
        },
        ink: {
          DEFAULT: '#161917',
          muted: '#555B57',
          subtle: '#7B817D',
        },
        skyTeal: {
          DEFAULT: '#3E6B73',
          deep: '#2D5057',
          soft: '#EDF3F4',
        },
      },
      fontFamily: {
        display: [
          '"Iowan Old Style"',
          '"Palatino Linotype"',
          '"Book Antiqua"',
          'Palatino',
          'Georgia',
          'serif',
        ],
        sans: [
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        mono: [
          '"SFMono-Regular"',
          'ui-monospace',
          '"Cascadia Mono"',
          'Consolas',
          'monospace',
        ],
      },
      boxShadow: {
        tactile: '0 1px 2px rgba(22, 25, 23, 0.04), 0 12px 32px -16px rgba(22, 25, 23, 0.08)',
        'tactile-dark': '0 16px 40px -20px rgba(19, 42, 35, 0.28)',
        'btn-emerald': '0 1px 2px rgba(22, 25, 23, 0.08)',
        'btn-red': '0 1px 2px rgba(22, 25, 23, 0.08)',
        'btn-forest': '0 1px 2px rgba(22, 25, 23, 0.1)',
        'btn-amber': '0 1px 2px rgba(22, 25, 23, 0.08)',
        paper: '0 1px 2px rgba(22, 25, 23, 0.03), 0 6px 20px -12px rgba(22, 25, 23, 0.07)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      animation: {
        'dice-spin': 'diceSpin 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        diceSpin: {
          '0%': { transform: 'rotate(0deg) scale(0.92)' },
          '50%': { transform: 'rotate(180deg) scale(1.08)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
