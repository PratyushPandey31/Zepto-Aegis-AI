/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#080B0A',
          900: '#0D1512',
          850: '#111C18',
          800: '#16231D',
          700: '#223229',
          600: '#324A3D',
          500: '#4C6B58',
        },
        signal: {
          auto: '#4ADE9A',
          autodim: '#1F3D30',
          human: '#F5B454',
          humandim: '#3D2F17',
          alert: '#F0665C',
        },
        violet: {
          500: '#8B5CF6',
          400: '#A78BFA',
          300: '#C4B5FD',
        },
        ink: {
          50: '#F4F7F5',
          200: '#C7D3CC',
          400: '#8DA095',
          600: '#5B6D63',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(74,222,154,0.15), 0 0 24px -4px rgba(74,222,154,0.25)',
        card: '0 1px 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.6)',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.35, transform: 'scale(0.7)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        rise: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        pulseDot: 'pulseDot 1.4s ease-in-out infinite',
        rise: 'rise 0.35s ease-out both',
      },
    },
  },
  plugins: [],
}
