import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { BloomField } from '../ui/BloomField'
import { SoftwareFactory } from '../ui/SoftwareFactory'
import { ToolLogos } from '../ui/ToolLogos'
import { shift } from '@/content'
import { useSectionTracking } from '@/hooks'

/** A tiny factory: three bays under a sawtooth roof, the first one coral. It sits inside the open button. */
function FactoryMark() {
  return (
    <svg data-testid="factory-mark" aria-hidden="true" viewBox="0 0 48 32" className="h-7 w-10 shrink-0" fill="none">
      <path d="M2 30V12l14 7V12l14 7V12l14 7v11z" fill="currentColor" className="text-white/10" />
      <path d="M2 30V12l14 7V12l14 7V12l14 7v11z" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" className="text-white/60" />
      <rect x="6" y="21" width="7" height="9" rx="1" className="fill-coral" />
      <rect x="20" y="22" width="6" height="8" rx="1" stroke="currentColor" strokeWidth={1.4} className="text-white/45" />
      <rect x="34" y="22" width="6" height="8" rx="1" stroke="currentColor" strokeWidth={1.4} className="text-white/45" />
    </svg>
  )
}

/**
 * The situation: everyone is building a software factory. Charcoal, like a factory floor at night.
 * It opens closed, on the heading and one button. The button opens the line, the drawing and the tools.
 */
export function Shift() {
  const sectionRef = useSectionTracking('shift')
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <section
      ref={sectionRef}
      id="why"
      data-testid="why-section"
      // Spare bottom padding: the problem section slides over the end of this one.
      className="relative scroll-mt-16 overflow-hidden rounded-t-[28px] bg-charcoal px-6 pb-36 pt-24 md:rounded-t-[48px] md:pb-48 md:pt-32"
    >
      {/* Backdrop: the film's "a thousand flowers bloom" dot field */}
      <div className="absolute inset-0 z-0">
        <BloomField className="h-full w-full" />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-[420px] w-[820px] max-w-none -translate-x-1/2 rounded-full bg-coral/15 blur-3xl"
        />
      </div>

      <Reveal className="relative z-10 mx-auto max-w-3xl text-center">
        <Eyebrow className="mb-4">{shift.eyebrow}</Eyebrow>
        <SectionHeading level={2} centered className="section-heading mb-5 text-white">
          {shift.heading}
        </SectionHeading>
        <p data-testid="why-teaser" className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">
          {shift.teaser}
        </p>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.04] py-2 pl-3 pr-5 text-[15px] font-medium text-white/90 transition-colors duration-hover hover:border-white/60 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <FactoryMark />
          {shift.expand}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </Reveal>

      <div id={panelId}>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <p className="mx-auto mt-10 max-w-3xl text-center text-lg leading-relaxed text-white/75 md:mt-12 md:text-xl">
              {shift.introduction}
            </p>
            {/* The drawing needs more room than the text. */}
            <div className="mx-auto mt-12 max-w-7xl md:mt-16">
              <SoftwareFactory />
              <ToolLogos label={shift.toolsLabel} limit={6} tone="dark" className="mt-10 md:mt-12" />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
