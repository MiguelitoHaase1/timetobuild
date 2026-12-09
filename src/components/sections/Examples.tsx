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
      <section ref={sectionRef} id="impact" className="scroll-mt-16 bg-cream px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="mb-4">{impact.eyebrow}</Eyebrow>
            <SectionHeading level={2} centered className="section-heading">
              {impact.heading}
            </SectionHeading>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary md:text-xl">{impact.introduction}</p>
          </Reveal>

          {/* One box per outcome. The heading counts them, so keep the two in step. */}
          <ol className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            {impact.milestones.map((milestone, index) => (
              <li key={milestone.when}>
                <Reveal delay={index * 0.12} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-panel bg-white px-7 py-8 shadow-subtle transition-transform duration-300 hover:-translate-y-1 md:px-9 md:py-10">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-coral" />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-6 top-5 select-none font-serif text-[120px] font-semibold leading-none text-coral/10 transition-colors duration-300 group-hover:text-coral/25 md:right-8"
                    >
                      {index + 1}
                    </span>
                    <span className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-coral text-white">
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

          <Reveal className="mx-auto mt-12 max-w-2xl text-center">
            <p className="text-lg leading-relaxed text-text-secondary md:text-xl">{impact.engagement}</p>
          </Reveal>

        </div>
      </section>

    </>
  )
}
