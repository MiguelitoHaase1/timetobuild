import type { Config } from 'tailwindcss'

/**
 * Lab Notebook test version, 12 Dec 2026 (design/lab-notebook.md): paper, ink and one red.
 * The token names are the live site's, so the pop-ups take the new look without being rewritten.
 */
const paper = '#E3ECD9'
const sheet = '#F6F5EF'
const ink = '#1B2840'
const red = '#A8352A'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    // Square corners and no shadows, whatever a component asks for. `circle` is for drawings that are round.
    borderRadius: { none: '0', sm: '0', DEFAULT: '0', md: '0', lg: '0', xl: '0', '2xl': '0', full: '0', button: '0', card: '0', panel: '0', circle: '9999px' },
    boxShadow: { none: 'none', sm: 'none', DEFAULT: 'none', lg: 'none', xl: 'none', subtle: 'none' },
    extend: {
      colors: {
        white: sheet,
        black: ink,
        ink,
        paper,
        sheet,
        red,
        coral: { DEFAULT: red, light: paper, tint: paper },
        cream: { DEFAULT: sheet, panel: paper },
        charcoal: ink,
        ember: { DEFAULT: red, deep: red },
        sage: { DEFAULT: ink, tint: paper, deep: ink },
        text: { primary: ink, secondary: ink, muted: ink },
        border: { light: 'rgba(27, 40, 64, 0.35)', medium: ink },
      },
      // Red is for words. Anything that was filled or framed in the accent is ink.
      backgroundColor: { coral: { DEFAULT: ink, light: paper, tint: paper }, ember: { DEFAULT: ink, deep: red } },
      borderColor: { coral: { DEFAULT: ink } },
      fontFamily: {
        display: ['Newsreader', 'Georgia', 'serif'],
        heading: ['Newsreader', 'Georgia', 'serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Newsreader', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      // The serif is never bolder than 500.
      fontWeight: { semibold: '500', bold: '500' },
      fontSize: { h1: '44px', h2: '32px', body: '20px', small: '15px' },
      transitionDuration: { hover: '150ms' },
    },
  },
  plugins: [],
} satisfies Config
