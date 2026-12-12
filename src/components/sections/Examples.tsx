import { Reveal } from '../ui/Reveal'
import { OutcomeArt, type OutcomeArtName } from '../ui/OutcomeArt'
import { StorySection } from '../ui/StorySection'
import { impact, outcomesVideo } from '@/content'

/** How each outcome is shown: its drawing, and the colour of its poster. */
const posters: Record<(typeof impact.milestones)[number]['icon'], { art: OutcomeArtName; panel: string; numeral: string }> = {
  shield: { art: 'defend', panel: 'bg-charcoal', numeral: 'text-coral' },
  growth: { art: 'revenue', panel: 'bg-coral', numeral: 'text-charcoal' },
}

/** The outcome: what the client gains. Rust, so the story ends on the strongest colour. The button opens one poster per outcome. */
export function Examples() {
  return (
    <StorySection
      id="impact"
      testId="outcomes-section"
      trackAs="examples"
      tone="rust"
      part={4}
      label={impact.label}
      heading={impact.heading}
      sentence={impact.sentence}
      explore={impact.expand}
      mark="gain"
      video={outcomesVideo}
    >
      <div className="mx-auto max-w-6xl">
        {/* One poster per outcome: the drawing, then a big numeral locked up with the title. The heading names both, so keep the two in step. */}
        <ol aria-label={impact.label} className="-mx-2 grid gap-5 md:mx-0 md:grid-cols-2 md:gap-6">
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
      </div>
    </StorySection>
  )
}
