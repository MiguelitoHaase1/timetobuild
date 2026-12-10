import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { LineIcon } from '../ui/LineIcon'
import { impact } from '@/content'
import { useSectionTracking } from '@/hooks'

export function Examples() {
  const sectionRef = useSectionTracking('examples')

  return (
    <>
      <section ref={sectionRef} id="impact" data-testid="outcomes-section" className="sheet scroll-mt-16 bg-sage-tint px-6 pb-36 pt-24 md:pb-48 md:pt-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow tone="sage" className="mb-4">
              {impact.eyebrow}
            </Eyebrow>
            <SectionHeading level={2} centered className="section-heading">
              {impact.heading}
            </SectionHeading>
            <p className="mt-6 text-lg leading-relaxed text-text-primary/75 md:text-xl">{impact.introduction}</p>
          </Reveal>

          {/* One box per outcome. The heading counts them, so keep the two in step. */}
          <ol aria-label={impact.heading} className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            {impact.milestones.map((milestone, index) => (
              <li key={milestone.when}>
                <Reveal delay={index * 0.12} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-panel bg-white px-7 py-8 shadow-subtle transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-18px_rgba(74,97,68,0.45)] motion-reduce:transform-none md:px-9 md:py-10">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-coral" />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-6 top-5 select-none font-serif text-[120px] font-semibold leading-none text-coral/10 transition-colors duration-300 group-hover:text-coral/25 md:right-8"
                    >
                      {index + 1}
                    </span>
                    <span className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-coral text-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transform-none">
                      <LineIcon name={milestone.icon} />
                    </span>
                    <p className="relative font-serif text-[30px] font-semibold leading-[1.1] text-text-primary md:text-[34px]">
                      {milestone.when}
                    </p>
                    <p className="relative mt-3 text-[17px] leading-relaxed text-text-secondary">{milestone.what}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

        </div>
      </section>

    </>
  )
}
