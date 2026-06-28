import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors from index.html
        ink: '#050b1a',
        'ink-2': '#07112a',
        'ink-3': '#060e22',
        graphite: '#283246',
        blue: {
          DEFAULT: '#2b8ef5',
          100: '#dcebff',
          200: '#b9d8ff',
          300: '#8fc2ff',
        },
        cyan: {
          DEFAULT: '#25c4f0',
          100: '#d2f4fc',
          200: '#a6e9f9',
          300: '#79dff6',
        },
        sky: '#9fd4ff',
        mist: '#8b9bb3',
        // Cybercore colors
        cybercore: {
          bg: '#000308',
          light: '#00e5ff',
          highlight: '#ffb86c',
        },
      },
      fontFamily: {
        brand: ['Utendo', 'Plus Jakarta Sans', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.5px',
      },
      keyframes: {
        // Existing animations from index.html
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        spinSlow: {
          'to': { transform: 'rotate(360deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.9' },
        },
        growBar: {
          'from': { transform: 'scaleX(0)' },
          'to': { transform: 'scaleX(1)' },
        },
        // Cybercore animations
        rise: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateY(-5%)', opacity: '0' },
        },
        fade: {
          '0%, 100%': { opacity: '0' },
          '5%, 85%': { opacity: '0.8' },
        },
        floorGlow: {
          '0%, 100%': { transform: 'scale(0.95)', opacity: '0.7' },
          '50%': { transform: 'scale(1.05)', opacity: '1' },
        },
        mainGlow: {
          'from': { opacity: '0.5', filter: 'blur(30px)' },
          'to': { opacity: '0.7', filter: 'blur(20px)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        fadeIn: 'fadeIn 0.9s ease forwards',
        floatSlow: 'floaty 7s ease-in-out infinite',
        spinSlow: 'spinSlow 60s linear infinite',
        pulseGlow: 'pulseGlow 6s ease-in-out infinite',
        growBar: 'growBar 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        rise: 'rise 5s ease-out forwards',
        fade: 'fade 5s ease-out forwards',
        floorGlow: 'floorGlow 4s ease-in-out infinite',
        mainGlow: 'mainGlow 3s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
}
export default config