import { ReactNode } from 'react'

/** Coral is the default. Cream is for the ember section, sage for the sage one: coral is too faint on both. */
const tones = {
  coral: 'text-coral',
  cream: 'text-cream',
  sage: 'text-sage-deep',
} as const

interface EyebrowProps {
  children: ReactNode
  tone?: keyof typeof tones
  className?: string
}

/** Small uppercase label that sits above a section heading. */
export function Eyebrow({ children, tone = 'coral', className = '' }: EyebrowProps) {
  return (
    <p className={`text-[12px] font-semibold uppercase tracking-[0.18em] ${tones[tone]} ${className}`.trim()}>
      {children}
    </p>
  )
}
