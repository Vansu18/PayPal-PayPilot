/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        page: {
          DEFAULT: '#F4F7FD',
          alt: '#EBF2FA',
        },
        navy: {
          DEFAULT: '#092C65',
          dark: '#051B40',
          light: '#0D387A',
        },
        royal: {
          DEFAULT: '#003087',
          hover: '#00256B',
          light: '#1769AA',
          subtle: '#EBF2FA',
        },
        slate: {
          text: '#536782',
          subtle: '#7E92AB',
          border: '#DFE7F1',
          borderDark: '#CCD8E6',
        },
        accent: {
          teal: '#0D7856',
          tealSubtle: '#E6F7F1',
          amber: '#B45309',
          amberSubtle: '#FEF3C7',
          rose: '#BE123C',
          roseSubtle: '#FFE4E6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(9, 44, 101, 0.04), 0 1px 2px rgba(9, 44, 101, 0.02)',
        card: '0 2px 8px -2px rgba(9, 44, 101, 0.05), 0 1px 3px rgba(9, 44, 101, 0.03)',
        dropdown: '0 8px 24px -4px rgba(9, 44, 101, 0.1), 0 2px 6px rgba(9, 44, 101, 0.04)',
        modal: '0 24px 48px -12px rgba(9, 44, 101, 0.18), 0 4px 12px rgba(9, 44, 101, 0.06)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
    },
  },
  plugins: [],
};
