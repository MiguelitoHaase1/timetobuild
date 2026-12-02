import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { BloomField } from '../ui/BloomField'
import { shift } from '@/content'
import { useSectionTracking } from '@/hooks'

export function Shift() {
  const sectionRef = useSectionTracking('shift')
  return (
    <>
      <section ref={sectionRef} id="why" className="relative scroll-mt-16 overflow-hidden px-6 py-24 md:py-32">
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
              {shift.introduction.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'font-serif text-2xl leading-snug text-white md:text-[28px]'
                      : 'text-lg leading-relaxed text-white/85 md:text-xl'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

        </div>
      </section>
    </>
  )
}
