import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { impact } from '@/content'
import { useSectionTracking } from '@/hooks'

export function Examples() {
  const sectionRef = useSectionTracking('examples')

  return (
    <>
      <section ref={sectionRef} id="impact" data-testid="outcomes-section" className="sheet scroll-mt-16 bg-sage-tint px-6 pb-24 pt-24 md:pb-32 md:pt-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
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
                  <div className="h-full border-t border-text-primary/20 pt-6">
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
