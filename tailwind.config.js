/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: '#ff2d78',
          cyan: '#00f0ff',
          orange: '#ff6b35',
          green: '#39ff14',
        },
        space: {
          black: '#050508',
          dark: '#0d0d14',
          gray: '#1a1a28',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif'],
      },
      animation: {
        flicker: 'flicker 5s infinite',
        'glow-pulse': 'glow-pulse 2.5s ease-in-out infinite',
        scanline: 'scanline 10s linear infinite',
        'fade-up': 'fade-up 0.8s ease-out forwards',
      },
      keyframes: {
        flicker: {
          '0%, 88%, 91%, 94%, 100%': { opacity: '1' },
          '89%, 93%': { opacity: '0.5' },
          '92%': { opacity: '0.8' },
        },
        'glow-pulse': {
          '0%, 100%': { textShadow: '0 0 8px #ff2d78, 0 0 20px #ff2d78' },
          '50%': { textShadow: '0 0 16px #ff2d78, 0 0 40px #ff2d78, 0 0 80px #ff2d78' },
        },
        scanline: {
          '0%': { top: '-4px' },
          '100%': { top: '100%' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
