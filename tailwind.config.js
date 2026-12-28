/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0D10',
        charcoal: '#12161C',
        graphite: '#1B2028',
        slateLine: '#272E3A',
        ivory: '#F5F3EE',
        sand: '#ECE8DF',
        stoneLine: '#D4CEC2',
        cobalt: '#1D5BFF',
        cobaltHover: '#1447CC',
        vermilion: '#FF5A1F',
        ink: '#0F1216',
        mutedDark: '#9CA3AF',
        mutedLight: '#525965',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        syne: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
