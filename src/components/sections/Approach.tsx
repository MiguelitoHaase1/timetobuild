import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { ToolLogos } from '../ui/ToolLogos'
import { LineIcon } from '../ui/LineIcon'
import { approach, teamOs } from '@/content'
import { TeamOsGrid } from '../ui/TeamOsGrid'
import { useSectionTracking } from '@/hooks'

export function Approach() {
  const sectionRef = useSectionTracking('approach')

  return (
    <section ref={sectionRef} id="approach" className="scroll-mt-16 bg-cream-panel px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="mb-4">{approach.eyebrow}</Eyebrow>
          <SectionHeading level={2} centered className="section-heading mb-6">
            {approach.heading}
          </SectionHeading>
          <p className="text-lg leading-relaxed text-text-secondary md:text-xl">{approach.subheading}</p>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {approach.cards.map((card, index) => (
            <li key={card.number}>
              <Reveal delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-panel border border-border-light bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-coral/60 hover:shadow-subtle md:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-coral transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                  <div className="flex items-start justify-between">
                    <span aria-hidden="true" className="font-serif text-6xl font-semibold leading-none text-coral">
                      {card.number}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-card bg-coral/10 text-coral transition-colors duration-300 group-hover:bg-coral group-hover:text-white">
                      <LineIcon name={card.icon} />
                    </span>
                  </div>
                  <h3 className="mb-3 mt-6 text-[22px] font-semibold leading-tight text-text-primary">
                    {card.title}
                  </h3>
                  <p className="text-[16px] leading-relaxed text-text-secondary">{card.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

          {/* Where we start: the Team OS */}
          <div className="mt-20">
            <Reveal className="mx-auto mb-12 max-w-3xl text-center">
              <Eyebrow className="mb-4">{teamOs.eyebrow}</Eyebrow>
              <h3 className="mb-5 font-serif text-[30px] font-semibold leading-tight text-text-primary md:text-[36px]">
                {teamOs.heading}
              </h3>
              <p className="text-lg leading-relaxed text-text-secondary md:text-xl">{teamOs.introduction}</p>
            </Reveal>
            <TeamOsGrid />
            <Reveal className="mx-auto mt-10 max-w-3xl text-center">
              <p className="text-lg leading-relaxed text-text-primary">{teamOs.closing}</p>
            </Reveal>
          </div>

        <Reveal className="mt-16">
          <ToolLogos label={approach.toolsLabel} />
        </Reveal>
      </div>
    </section>
  )
}
