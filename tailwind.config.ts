import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    colors: {
      transparent: 'transparent',
      white: '#FFFFFF',
      black: '#000000',
      bg: {
        DEFAULT: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        elevated: 'rgb(var(--c-elevated) / <alpha-value>)',
      },
      ink: {
        DEFAULT: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-ink-muted) / <alpha-value>)',
        faint: 'rgb(var(--c-ink-faint) / <alpha-value>)',
      },
      /** Light lines and overlays on the page: white in dark mode, ink in light mode. */
      fg: 'rgb(var(--c-fg) / <alpha-value>)',
      border: 'rgb(var(--c-fg) / 0.1)',
      // Palette: cherry, blueberry, limeade, strawberry, raspberry.
      cherry: 'rgb(var(--c-cherry) / <alpha-value>)',
      blueberry: 'rgb(var(--c-blueberry) / <alpha-value>)',
      lime: 'rgb(var(--c-lime) / <alpha-value>)',
      strawberry: 'rgb(var(--c-strawberry) / <alpha-value>)',
      raspberry: 'rgb(var(--c-raspberry) / <alpha-value>)',
    },
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      keyframes: {
        // The row holds two copies of the phrase: -50% is one full copy.
        phrase: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        phrase: 'phrase 32s linear infinite',
        // Starts part-way through, so the two rows never line up.
        'phrase-slow': 'phrase 44s linear -8s infinite',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-body)', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.75rem, 7vw, 6.5rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        display: ['clamp(2rem, 4.5vw, 3.75rem)', { lineHeight: '1.02', letterSpacing: '-0.01em' }],
      },
    },
  },
  plugins: [],
}
export default config
