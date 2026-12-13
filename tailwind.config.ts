import type { Config } from 'tailwindcss';

/**
 * Token warna dipetakan langsung ke CSS Variables dari `src/styles/tokens.css`
 * agar identitas Deep Indigo & Warm Terracotta tetap satu sumber kebenaran.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          950: 'var(--color-primary-950)',
          900: 'var(--color-primary-900)',
          700: 'var(--color-primary-700)',
          600: 'var(--color-primary-600)',
          100: 'var(--color-primary-100)',
          50: 'var(--color-primary-50)',
        },
        accent: {
          700: 'var(--color-accent-700)',
          600: 'var(--color-accent-600)',
          500: 'var(--color-accent-500)',
          200: 'var(--color-accent-200)',
          100: 'var(--color-accent-100)',
          50: 'var(--color-accent-50)',
        },
        canvas: 'var(--color-bg-canvas)',
        subtle: 'var(--color-bg-subtle)',
        card: 'var(--color-bg-card)',
        border: 'var(--color-border)',
        'border-strong': 'var(--color-border-strong)',
        ink: {
          DEFAULT: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
          inverse: 'var(--color-text-inverse)',
        },
        positive: {
          DEFAULT: 'var(--color-positive)',
          bg: 'var(--color-positive-bg)',
        },
        warning: {
          DEFAULT: 'var(--color-warning)',
          bg: 'var(--color-warning-bg)',
        },
        danger: {
          DEFAULT: 'var(--color-danger)',
          bg: 'var(--color-danger-bg)',
        },
        info: {
          DEFAULT: 'var(--color-info)',
          bg: 'var(--color-info-bg)',
        },
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        mono: 'var(--font-mono)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      minHeight: {
        touch: 'var(--touch-target-min)',
      },
      minWidth: {
        touch: 'var(--touch-target-min)',
      },
      maxWidth: {
        content: '64rem',
      },
      keyframes: {
        'toast-in': {
          from: { opacity: '0', transform: 'translateY(-8px) scale(0.98)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'toast-out': {
          from: { opacity: '1' },
          to: { opacity: '0', transform: 'translateY(-4px)' },
        },
        'drawer-in': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'toast-in': 'toast-in 180ms ease-out',
        'toast-out': 'toast-out 150ms ease-in',
        'drawer-in': 'drawer-in 220ms ease-out',
        'accordion-down': 'accordion-down 200ms ease-out',
        'accordion-up': 'accordion-up 200ms ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config;
