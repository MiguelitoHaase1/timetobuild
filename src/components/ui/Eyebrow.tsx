import { ReactNode } from 'react'

interface EyebrowProps {
  children: ReactNode
  className?: string
}

/** Small uppercase label that sits above a section heading. */
export function Eyebrow({ children, className = '' }: EyebrowProps) {
  return (
    <p className={`text-[12px] font-semibold uppercase tracking-[0.18em] text-coral ${className}`.trim()}>
      {children}
    </p>
  )
}
