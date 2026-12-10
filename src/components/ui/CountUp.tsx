import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

interface CountUpProps {
  value: number
  prefix?: string
  suffix?: string
}

const format = (n: number) => Math.round(n).toLocaleString('en-US')

/**
 * Counts up to the number once, as it scrolls into view.
 * The real value is what renders first, so it is right without JavaScript timing, in tests and with reduced motion.
 */
export function CountUp({ value, prefix = '', suffix = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const [shown, setShown] = useState(value)

  useEffect(() => {
    if (!inView || reduceMotion) return
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setShown,
    })
    return () => controls.stop()
  }, [inView, reduceMotion, value])

  return (
    <span ref={ref} className="tabular-nums">
      {/* Screen readers get the number itself, not the count. */}
      <span className="sr-only">{`${prefix}${format(value)}${suffix}`}</span>
      <span aria-hidden="true">{`${prefix}${format(shown)}${suffix}`}</span>
    </span>
  )
}
