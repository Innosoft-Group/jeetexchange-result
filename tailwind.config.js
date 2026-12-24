const defaultColors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      dropShadow: {
        xs: '0 1px 1px rgba(0,0,0,0.05)',
        sm: '0 1px 2px rgba(0,0,0,0.08)',
        md: '0 2px 4px rgba(0,0,0,0.12)',
        lg: '0 4px 8px rgba(0,0,0,0.15)',
        xl: '0 8px 16px rgba(0,0,0,0.18)',
        '2xl': '0 12px 24px rgba(0,0,0,0.22)',
      },
      screens: {
        xs: '480px',
        md2: '950px',
        lg2: '1100px',
        xl2: '1350px',
      },
      boxShadow: {
        'solid-black': '3px 3px 0px 0px #000000',
        'navy-shadow': '0px 4px 20px 0px rgba(7,44,80,0.15)',
        'gold-shadow': '0px 4px 16px 0px rgba(234,173,7,0.30)',
      },
      fontSize: {
        9: '9px',
        10: '10px',
        11: '11px',
        12: '12px',
        13: '13px',
        15: '15px',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(90deg, #043C11 0%, #067A1A 50%, #089A20 100%)',
        'gradient-secondary': 'linear-gradient(90deg, #04B31C 0%, #08E226 52.88%, #00A417 100%)',
        // 'green-gradient': 'linear-gradient(90deg, #04B31C 0%, #08E226 52.88%, #00A417 100%)',
        'gradient-green': 'linear-gradient(to right, #04B31C, #08E226, #00A417)',
        'footer-gradient': `
          linear-gradient(0deg, rgba(0, 0, 0, 0.54), rgba(0, 0, 0, 0.54)),
          linear-gradient(90deg, #04B31C 0%, #08E226 52.88%, #00A417 100%),
          linear-gradient(90deg, #FB830B -10.94%, #FEB759 44.66%, #FB8108 89.06%)
        `,
        'btn-gradient': 'linear-gradient(180deg, #fec733 0%, #fbac40 100%)',
        'golden-gredient': 'linear-gradient(180deg, #fec733 0%, #fbac40 100%)',
        'login-gradient': 'linear-gradient(135deg, #072C50 0%, #0e4d8a 100%)',
        tableHead: 'linear-gradient(90deg, #072C50 0%, #0a3d6e 100%)',
        header: 'linear-gradient(180deg, #072C50 0%, #083258 100%)',
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))', // Gold
          foreground: 'hsl(var(--primary-foreground))', // Navy
          light: '#F5F7FA', // light neutral surface
          dark: '#072C50', // Navy
          body: '#161616',
          golden: '#EAAD07', // Gold accent
          'dark-gray': '#804100',
          brown: '#EAAD07', // default button fill
          darkText: '#072C50', // Navy
          green: '#EAAD07', // Gold accent (hover/badge)
          brown1: '#C08A00', // darkened Gold for hover states
          dark2: '#003107',
          'dark-blue': '#071123',
          'light-blue': '#04A0E2',
          white: '#FFFFFF',
        },
        'odd-pink': {
          100: '#FDD4DD',
          300: '#FBBFCB',
          500: '#FAA9BA',
        },
        'odd-blue': {
          100: '#B9DDF7',
          300: '#95CCF3',
          500: '#72BBEF',
        },
        sidebar: '#072C50',
        'win-navy': '#072C50',
        'win-gold': '#EAAD07',
        gray: { DEFAULT: '#072C50', ...defaultColors.gray },
        'light-gray': '#D9D9D9',
        'dark-gray': '#804100',
        'main-bg': '#F5F7FA',
        green: { DEFAULT: '#EAAD07', ...defaultColors.green },
        'odds-red': '#F5DAD7',
        'odds-blue': '#E7EEF8',
        blue: { DEFAULT: '#2E70E8', ...defaultColors.blue },
        purple: '#6654E6',
        'dark-blue': '#000080',
        brown: '#804100',
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
        'fade-in': {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        'fade-out': {
          from: { opacity: 1 },
          to: { opacity: 0 },
        },
        'slide-in-from-top': {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-bottom': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-from-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'fade-out': 'fade-out 0.2s ease-out',
        'slide-in-from-top': 'slide-in-from-top 0.3s ease-out',
        'slide-in-from-bottom': 'slide-in-from-bottom 0.3s ease-out',
        'slide-in-from-left': 'slide-in-from-left 0.3s ease-out',
        'slide-in-from-right': 'slide-in-from-right 0.3s ease-out',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
