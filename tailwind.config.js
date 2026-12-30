/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
<<<<<<< HEAD
        // White-First Editorial System
        surface: '#FFFFFF',
        surfaceAlt: '#F8FAFC',
        ink: '#171717',
        body: '#52525B',
        accent: '#2563EB',
        accentHover: '#1D4ED8',
        accentSoft: '#EFF6FF',
        line: '#E5E7EB',
        // Occasional dark charcoal contrast sections
        charcoalBg: '#111317',
        charcoalCard: '#181B22',
        charcoalLine: '#272B35',
        charcoalMuted: '#A1A1AA',
        // Aliases kept compatible across components
        obsidian: '#FFFFFF',
        charcoal: '#F8FAFC',
        graphite: '#F1F5F9',
        slateLine: '#E5E7EB',
        ivory: '#171717',
        sand: '#F8FAFC',
        stoneLine: '#E5E7EB',
        cobalt: '#2563EB',
        cobaltHover: '#1D4ED8',
        cyanGlow: '#1D4ED8',
        vermilion: '#2563EB',
        mutedDark: '#52525B',
        mutedLight: '#52525B',
=======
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
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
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
<<<<<<< HEAD
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.08)',
        card: '0 1px 3px rgba(15, 23, 42, 0.05), 0 12px 32px -16px rgba(15, 23, 42, 0.1)',
      },
=======
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
    },
  },
  plugins: [],
};
