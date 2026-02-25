/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        surface: '#111118',
        primary: '#6366f1',
        secondary: '#22d3ee',
        textPrimary: '#f1f5f9',
        textMuted: '#64748b',
        borderSubtle: 'rgba(255,255,255,0.08)'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 30px rgba(99, 102, 241, 0.5)'
      },
      animation: {
        'float-slow': 'float 12s ease-in-out infinite',
        'pulse-slow': 'pulse 8s ease-in-out infinite',
        'gradient-mesh': 'gradientMesh 18s ease infinite alternate'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        pulse: {
          '0%, 100%': { opacity: 0.7 },
          '50%': { opacity: 1 }
        },
        gradientMesh: {
          '0%': {
            transform: 'translate3d(0, 0, 0) scale(1)'
          },
          '50%': {
            transform: 'translate3d(-5%, 4%, 0) scale(1.08)'
          },
          '100%': {
            transform: 'translate3d(6%, -6%, 0) scale(1.03)'
          }
        }
      }
    }
  },
  plugins: []
};

