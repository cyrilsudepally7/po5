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
        bg: {
          base: '#07080A',
          card: '#0B0F14',
          subtle: '#0E1218',
          border: '#1B2430',
        },
        orange: {
          glow: '#FF6A00',
          mid: '#FF7A18',
          light: '#FFB347',
          muted: '#FF7A1840',
        },
        text: {
          primary: '#EDEFF2',
          muted: '#9AA4B2',
          dim: '#5A6478',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(135deg, #FF6A00 0%, #FF7A18 50%, #FFB347 100%)',
        'orange-subtle': 'linear-gradient(135deg, #FF6A0015 0%, #FF7A1808 100%)',
        'card-gradient': 'linear-gradient(145deg, #0E1218 0%, #0B0F14 100%)',
        'shine': 'linear-gradient(105deg, transparent 40%, rgba(255,122,24,0.15) 50%, transparent 60%)',
      },
      boxShadow: {
        'orange-glow': '0 0 30px rgba(255,106,0,0.3)',
        'orange-sm': '0 0 15px rgba(255,106,0,0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.6)',
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite',
        'blob': 'blob 8s infinite',
        'pulse-orange': 'pulseOrange 2s infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        blob: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
        },
        pulseOrange: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,106,0,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(255,106,0,0.5)' },
        },
      },
      borderRadius: {
        'xl2': '14px',
        'xl3': '18px',
      },
    },
  },
  plugins: [],
}

export default config
