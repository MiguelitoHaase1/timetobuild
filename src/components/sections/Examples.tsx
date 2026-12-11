import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { OutcomeArt, type OutcomeArtName } from '../ui/OutcomeArt'
import { VideoBox } from '../ui/VideoBox'
import { impact, outcomesVideo } from '@/content'
import { useSectionTracking } from '@/hooks'

/** How each outcome is shown: its drawing, and the colour of its poster. */
const posters: Record<(typeof impact.milestones)[number]['icon'], { art: OutcomeArtName; panel: string; numeral: string }> = {
  shield: { art: 'defend', panel: 'bg-charcoal', numeral: 'text-coral' },
  growth: { art: 'revenue', panel: 'bg-coral', numeral: 'text-charcoal' },
}

export function Examples() {
  const sectionRef = useSectionTracking('examples')

  return (
    <>
      <section ref={sectionRef} id="impact" data-testid="outcomes-section" className="sheet scroll-mt-16 bg-cream px-6 pb-24 pt-24 md:pb-32 md:pt-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading level={2} centered className="section-heading">
              {impact.heading}
            </SectionHeading>
            <p className="mt-6 text-lg leading-relaxed text-text-primary/75 md:text-xl">{impact.introduction}</p>
          </Reveal>

          {/* One poster per outcome: the drawing, then a big numeral locked up with the title. The intro counts them, so keep the two in step. */}
          <ol aria-label={impact.heading} className="-mx-2 mt-12 grid gap-5 md:mx-0 md:mt-16 md:grid-cols-2 md:gap-6">
            {impact.milestones.map((milestone, index) => {
              const poster = posters[milestone.icon]
              return (
                <li key={milestone.when}>
                  <Reveal delay={index * 0.12} className="h-full">
                    <div className={`flex h-full flex-col overflow-hidden rounded-panel shadow-subtle ${poster.panel}`}>
                      <div className="px-3 pt-5 md:px-8 md:pt-8">
                        <OutcomeArt name={poster.art} />
                      </div>
                      <div className="flex flex-1 flex-col px-6 pb-8 pt-3 md:px-10 md:pb-11 md:pt-4">
                        <div className="flex items-center gap-4 md:gap-6">
                          <span
                            aria-hidden="true"
                            data-testid="outcome-numeral"
                            className={`font-heading text-[104px] font-semibold leading-[0.8] tracking-tighter md:text-[136px] ${poster.numeral}`}
                          >
                            {index + 1}
                          </span>
                          <p className="max-w-[6.5em] font-heading text-[38px] font-semibold leading-[1.02] tracking-tight text-white md:text-[50px]">
                            {milestone.when}
                          </p>
                        </div>
                        <p className="mt-6 text-[18px] leading-snug text-white md:mt-8 md:text-[21px]">{milestone.what}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>

          {/* Michael says it himself: what the two outcomes look like when the factory is used right. Closed until tapped, like the one in the hero. */}
          <Reveal className="mt-10 text-center md:mt-14">
            <VideoBox video={outcomesVideo} />
          </Reveal>
        </div>
      </section>

    </>
  )
}
