/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: 'var(--color-paper)',
        'paper-2': 'var(--color-paper-2)',
        'paper-3': 'var(--color-paper-3)',
        ink: 'var(--color-ink)',
        'ink-2': 'var(--color-ink-2)',
        muted: 'var(--color-muted)',
        rule: 'var(--color-rule)',
        'rule-dark': 'var(--color-rule-dark)',
        brand: 'var(--color-accent)',
        'brand-deep': 'var(--color-accent-deep)',
        'brand-ink': 'var(--color-accent-ink)',
        'brand-soft': 'var(--color-accent-soft)',
        'brand-muted': 'var(--color-accent-muted)',
        'brand-glass': 'var(--color-accent-glass)',
        'brand-glass-strong': 'var(--color-accent-glass-strong)',
        'brand-line': 'var(--color-accent-line)',
        overlay: 'var(--color-overlay)',
        focus: 'var(--color-focus)',
        error: 'var(--color-error)',
        'error-soft': 'var(--color-error-soft)',
        success: 'var(--color-success)',
        'success-soft': 'var(--color-success-soft)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        code: 'var(--font-outlier)',
      },
      fontSize: {
        section: 'var(--text-section)',
        title: 'var(--text-title)',
        lead: 'var(--text-lead)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        lift: 'var(--shadow-lift)',
      },
      maxWidth: {
        container: 'var(--container)',
      },
    },
  },
  plugins: [],
};
