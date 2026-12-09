import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { BloomField } from '../ui/BloomField'
import { SoftwareFactory } from '../ui/SoftwareFactory'
import { ToolLogos } from '../ui/ToolLogos'
import { shift } from '@/content'
import { useSectionTracking } from '@/hooks'

/** The situation: everyone is building a software factory. Charcoal, like a factory floor at night. */
export function Shift() {
  const sectionRef = useSectionTracking('shift')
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
        <SectionHeading level={2} centered className="section-heading mb-6 text-white">
          {shift.heading}
        </SectionHeading>
        <p className="text-lg leading-relaxed text-white/75 md:text-xl">{shift.introduction}</p>
      </Reveal>

      {/* The drawing needs more room than the text. */}
      <Reveal delay={0.1} className="relative z-10 mx-auto mt-12 max-w-7xl md:mt-16">
        <SoftwareFactory />
        <ToolLogos label={shift.toolsLabel} limit={6} tone="dark" className="mt-10 md:mt-12" />
      </Reveal>
    </section>
  )
}
