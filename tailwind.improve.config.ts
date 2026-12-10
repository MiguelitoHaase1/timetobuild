// Tailwind for the drop-in overlay bundle: same theme as the site, but only
// scans the overlay's own files. Used via @config in src/improve/overlay.css.
import type { Config } from 'tailwindcss'
import base from './tailwind.config'

export default {
  ...base,
  content: ['./src/improve/**/*.{ts,tsx}'],
} satisfies Config
