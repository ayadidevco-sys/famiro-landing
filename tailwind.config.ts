import type { Config } from 'tailwindcss'

const color = (token: string) => `var(--color-${token})`

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: color('background'),
        surface: color('surface'),
        'surface-subtle': color('surface-subtle'),
        outline: color('outline'),
        'on-surface': color('on-surface'),
        'on-surface-variant': color('on-surface-variant'),
        primary: color('primary'),
        'on-primary': color('on-primary'),
        'primary-deep': color('primary-deep'),
        'primary-container': color('primary-container'),
        'on-primary-container': color('on-primary-container'),
        secondary: color('secondary'),
        'on-secondary': color('on-secondary'),
        'secondary-container': color('secondary-container'),
        'on-secondary-container': color('on-secondary-container'),
        'soft-clay': color('soft-clay'),
        success: color('success'),
        'success-container': color('success-container'),
        warning: color('warning'),
        'warning-container': color('warning-container'),
        error: color('error'),
        'error-container': color('error-container'),
        cancelled: color('cancelled'),
        'cancelled-container': color('cancelled-container'),
      },
      fontFamily: {
        display: [
          '"Plus Jakarta Sans"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-lg': [
          '36px',
          {
            lineHeight: '44px',
            letterSpacing: '-0.02em',
            fontWeight: '700',
          },
        ],
        'display-lg-mobile': [
          '28px',
          {
            lineHeight: '36px',
            letterSpacing: '-0.02em',
            fontWeight: '700',
          },
        ],
        'headline-lg': [
          '24px',
          {
            lineHeight: '32px',
            letterSpacing: '-0.015em',
            fontWeight: '700',
          },
        ],
        'headline-md': [
          '18px',
          {
            lineHeight: '24px',
            letterSpacing: '-0.01em',
            fontWeight: '600',
          },
        ],
        'title-md': [
          '16px',
          {
            lineHeight: '22px',
            letterSpacing: '-0.01em',
            fontWeight: '600',
          },
        ],
        'body-lg': ['15px', { lineHeight: '22px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'label-lg': ['15px', { lineHeight: '20px', fontWeight: '600' }],
        'label-sm': [
          '12px',
          {
            lineHeight: '16px',
            letterSpacing: '0.01em',
            fontWeight: '600',
          },
        ],
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '48px',
        page: '16px',
      },
      borderRadius: {
        sm: '10px',
        md: '14px',
        lg: '20px',
        xl: '24px',
        '2xl': '28px',
        feature: '12px',
        squircle: '14px',
        full: '9999px',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        ambient: 'var(--shadow-ambient)',
        float: 'var(--shadow-float)',
      },
      maxWidth: {
        prose: '65ch',
      },
      transitionDuration: {
        state: 'var(--motion-state)',
        enter: 'var(--motion-enter)',
        exit: 'var(--motion-exit)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease-standard)',
        exit: 'var(--ease-exit)',
      },
      keyframes: {
        'surface-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'surface-in': 'surface-in var(--motion-enter) var(--ease-standard) both',
      },
    },
  },
  plugins: [],
} satisfies Config
