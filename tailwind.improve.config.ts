// Tailwind for the drop-in overlay bundle (src/improve/overlay.css). The overlay runs on all of Michael's
// apps, so it has its own theme: the one the site had before 12 Dec 2026. Restyling the site doesn't touch it.
import type { Config } from 'tailwindcss'

export default {
  content: ['./src/improve/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // "Nordic workshop" restyle, 10 Dec 2026: white paper, deep navy ink, one rust accent.
        // Token names are kept from the cream/coral house style so components did not need renaming.
        coral: {
          DEFAULT: '#C4532F',
          light: 'rgba(196, 83, 47, 0.1)',
          tint: '#FBEAE4',
        },
        // Page paper (white) and the stone band that alternates with it.
        cream: {
          DEFAULT: '#FFFFFF',
          panel: '#F3F2EF',
        },
        // The dark bands: deep navy, not black.
        charcoal: '#13213A',
        ember: {
          DEFAULT: '#C4532F',
          deep: '#9E3F22',
        },
        // Michael's signature sage, used once: the dot on the MH mark.
        sage: {
          DEFAULT: '#7E9A76',
          tint: '#F3F2EF',
          deep: '#4A6144',
        },
        text: {
          primary: '#14171C',
          secondary: '#565B63',
          muted: '#8B8F96',
        },
        border: {
          light: '#E6E4DF',
          medium: '#D0CDC6',
        },
      },
      fontFamily: {
        // Newsreader: a calm serif for his own words only (the hero quote, the Why me line). Plain f, no swash.
        display: ['Newsreader', 'Georgia', 'serif'],
        heading: ['"Schibsted Grotesk"', 'Inter', '-apple-system', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      fontSize: {
        'h1': '36px',
        'h2': '24px',
        'body': '17px',
        'small': '13px',
      },
      borderRadius: {
        'button': '6px',
        'card': '8px',
        'panel': '10px',
      },
      boxShadow: {
        'subtle': '0 4px 12px rgba(0, 0, 0, 0.08)',
      },
      transitionDuration: {
        'hover': '150ms',
      },
    },
  },
  plugins: [],
} satisfies Config
