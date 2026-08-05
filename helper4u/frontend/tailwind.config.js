/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
      },
      colors: {
        ink: {
          950: '#07090D',
          900: '#0B0E14',
          800: '#11151F',
          700: '#171C29',
          600: '#232939',
          500: '#374056',
        },
        brand: {
          50: '#eef3ff',
          200: '#b9caff',
          400: '#6690ff',
          500: '#3E7BFA',
          600: '#2D5FE0',
          700: '#2249B3',
        },
        violet: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        cyan: {
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#0FB6D4',
        },
        ember: {
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F2750E',
        },
        rose: {
          300: '#F9A8D4',
          400: '#F472B6',
          500: '#EC4899',
        },
        mint: {
          400: '#34D399',
          500: '#10B981',
        },
      },
      backgroundImage: {
        'meter-gradient': 'linear-gradient(90deg, #3E7BFA 0%, #8B5CF6 45%, #F472B6 75%, #FB923C 100%)',
        'aurora-a': 'radial-gradient(ellipse at top left, rgba(62,123,250,0.35), transparent 60%)',
        'aurora-b': 'radial-gradient(ellipse at bottom right, rgba(139,92,246,0.30), transparent 55%)',
        'aurora-c': 'radial-gradient(ellipse at center, rgba(34,211,238,0.16), transparent 60%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'glow-brand': '0 0 0 1px rgba(62,123,250,0.15), 0 20px 60px -15px rgba(62,123,250,0.35)',
        'glow-violet': '0 0 0 1px rgba(139,92,246,0.15), 0 20px 60px -15px rgba(139,92,246,0.35)',
        'card': '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 10px 40px -12px rgba(0,0,0,0.6)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(0.6deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.35, filter: 'blur(24px)' },
          '50%': { opacity: 0.7, filter: 'blur(34px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        meterFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        ticker: {
          '0%, 100%': { transform: 'scale(1)', opacity: 1 },
          '50%': { transform: 'scale(1.35)', opacity: 0.6 },
        },
        riseIn: {
          '0%': { opacity: 0, transform: 'translateY(18px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 5s ease-in-out infinite',
        shimmer: 'shimmer 1.6s infinite',
        meter: 'meterFlow 6s linear infinite',
        ticker: 'ticker 1.8s ease-in-out infinite',
        'rise-in': 'riseIn 0.7s cubic-bezier(0.16,1,0.3,1) both',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
