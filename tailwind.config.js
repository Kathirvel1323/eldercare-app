/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        elder: {
          bg: '#FAF7F2',
          card: '#FFFFFF',
          cream: '#F4ECE1',
          sand: '#EADECE',
          border: '#E8DED1',
          text: '#191512',
          muted: '#5C544D',
          teal: {
            DEFAULT: '#14453D',
            dark: '#0D302A',
            light: '#1D5E53',
            soft: '#E8F3F1'
          },
          coral: {
            DEFAULT: '#E2583E',
            dark: '#BF422B',
            light: '#EC7761',
            soft: '#FDF0EC'
          },
          terracotta: {
            DEFAULT: '#D95D39',
            dark: '#B84524',
            light: '#E67B5D',
            soft: '#FDEEE9'
          },
          sage: {
            DEFAULT: '#2D7A58',
            dark: '#1E573E',
            light: '#3E9B71',
            soft: '#EDF7F2'
          },
          amber: {
            DEFAULT: '#D97706',
            dark: '#B45309',
            light: '#F59E0B',
            soft: '#FEF3C7'
          },
          emergency: {
            DEFAULT: '#DC2626',
            dark: '#B91C1C',
            light: '#EF4444',
            soft: '#FEE2E2'
          },
          blue: {
            DEFAULT: '#1D4ED8',
            dark: '#1E40AF',
            light: '#3B82F6',
            soft: '#EFF6FF'
          },
          lavender: {
            DEFAULT: '#7C3AED',
            soft: '#F5F3FF'
          }
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(25, 21, 18, 0.05), 0 2px 6px -1px rgba(25, 21, 18, 0.03)',
        'soft-lg': '0 12px 32px -4px rgba(25, 21, 18, 0.08), 0 4px 12px -2px rgba(25, 21, 18, 0.04)',
        'lifted': '0 20px 40px -10px rgba(20, 69, 61, 0.15)',
        'warm': '0 10px 30px -5px rgba(226, 88, 62, 0.15)',
        'emerald': '0 10px 30px -5px rgba(45, 122, 88, 0.15)',
        'tactile': '0 6px 0 0 rgba(0,0,0,0.08)'
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    },
  },
  plugins: [],
}
