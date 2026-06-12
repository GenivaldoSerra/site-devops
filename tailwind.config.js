import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary:   '#0a0e1a',
          secondary: '#0f1629',
          card:      '#141c2e',
        },
        accent: {
          primary:   '#00d4ff',
          secondary: '#7c3aed',
          success:   '#10b981',
          warning:   '#f59e0b',
        },
        text: {
          primary:   '#e2e8f0',
          secondary: '#94a3b8',
          muted:     '#475569',
        },
        border: {
          DEFAULT: '#1e293b',
          accent:  'rgba(0,212,255,0.3)',
        },
      },
      fontFamily: {
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans:    ['IBM Plex Sans', 'Inter', 'sans-serif'],
        code:    ['Fira Code', 'monospace'],
      },
      fontSize: {
        'display': ['4rem',   { lineHeight: '1.1', fontWeight: '700' }],
        'h1':      ['4rem',   { lineHeight: '1.1', fontWeight: '700' }],
        'h2':      ['2.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'h3':      ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        'body':    ['1rem',   { lineHeight: '1.6', fontWeight: '400' }],
        'small':   ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
      },
      boxShadow: {
        'glow-cyan':   '0 0 20px rgba(0,212,255,0.3), 0 0 40px rgba(0,212,255,0.1)',
        'glow-purple': '0 0 20px rgba(124,58,237,0.3), 0 0 40px rgba(124,58,237,0.1)',
        'glow-green':  '0 0 20px rgba(16,185,129,0.3)',
        'card':        '0 4px 24px rgba(0,0,0,0.4)',
      },
      backgroundImage: {
        'grid-dots':  'radial-gradient(circle, #1e293b 1px, transparent 1px)',
        'gradient-hero': 'linear-gradient(135deg, #0a0e1a 0%, #0f1629 50%, #0a0e1a 100%)',
      },
      backgroundSize: {
        'grid': '32px 32px',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%':      { opacity: 0 },
        },
        'fade-in-up': {
          '0%':   { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        blink:      'blink 1s step-end infinite',
        'fade-in-up': 'fade-in-up 0.8s ease forwards',
        float:      'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
