/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        fire: {
          DEFAULT: '#DC2626',
          dark: '#991B1B',
        },
        ice: {
          DEFAULT: '#60A5FA',
          dark: '#1E40AF',
        },
        gold: {
          DEFAULT: '#F59E0B',
          light: '#FCD34D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Rajdhani', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at center, #1a0000 0%, #000000 60%)',
        'fire-ice': 'linear-gradient(135deg, #991B1B 0%, #000000 50%, #1E40AF 100%)',
        'card-glow': 'linear-gradient(135deg, rgba(220,38,38,0.08) 0%, rgba(0,0,0,0) 50%, rgba(96,165,250,0.08) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-red': 'glowRed 2s ease-in-out infinite alternate',
        'glow-blue': 'glowBlue 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glowRed: {
          from: { boxShadow: '0 0 10px #DC2626, 0 0 20px #DC2626' },
          to:   { boxShadow: '0 0 20px #991B1B, 0 0 40px #991B1B' },
        },
        glowBlue: {
          from: { boxShadow: '0 0 10px #60A5FA, 0 0 20px #60A5FA' },
          to:   { boxShadow: '0 0 20px #1E40AF, 0 0 40px #1E40AF' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
      dropShadow: {
        'fire': '0 0 16px #DC2626',
        'ice':  '0 0 16px #60A5FA',
        'gold': '0 0 12px #F59E0B',
      },
    },
  },
  plugins: [],
}
