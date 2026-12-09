import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { BloomField } from '../ui/BloomField'
import { SoftwareFactory } from '../ui/SoftwareFactory'
import { shift } from '@/content'
import { useSectionTracking } from '@/hooks'

const [lead, next] = shift.introduction
// The section ends on its strongest words, so they are set apart.
const closingLead = shift.closing.slice(0, shift.closing.length - shift.punch.length)

export function Shift() {
  const sectionRef = useSectionTracking('shift')
  return (
    <>
      <section ref={sectionRef} id="why" className="relative scroll-mt-16 overflow-hidden rounded-t-[28px] px-6 py-24 md:rounded-t-[48px] md:py-32">
        {/* Backdrop: the film's "a thousand flowers bloom" dot field on charcoal */}
        <div className="absolute inset-0 z-0 bg-[#141413]">
          <BloomField className="h-full w-full" />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-[420px] w-[820px] max-w-none -translate-x-1/2 rounded-full bg-coral/15 blur-3xl"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <Reveal className="text-center">
            <Eyebrow className="mb-4">{shift.eyebrow}</Eyebrow>
            <SectionHeading level={2} centered className="section-heading mb-10 text-white">
              {shift.heading}
            </SectionHeading>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mx-auto max-w-3xl space-y-6 text-center">
              <p className="font-serif text-2xl leading-snug text-white md:text-[28px]">{lead}</p>
              <p className="text-lg leading-relaxed text-white/85 md:text-xl">{next}</p>
            </div>
          </Reveal>

        </div>

        {/* The drawing needs more room than the text: six stations side by side on wide screens. */}
        <Reveal delay={0.15} className="relative z-10 mx-auto mt-14 max-w-7xl md:mt-16">
          <SoftwareFactory />
        </Reveal>

        <div className="relative z-10 mx-auto max-w-4xl">

          <Reveal className="mx-auto mt-14 max-w-3xl text-center md:mt-16">
            <p className="text-lg leading-relaxed text-white/85 md:text-xl">
              {closingLead}
              <span className="mt-3 block font-serif text-[28px] font-semibold leading-tight text-coral md:text-[40px]">
                {shift.punch}
              </span>
            </p>
          </Reveal>

        </div>
      </section>
    </>
  )
}
