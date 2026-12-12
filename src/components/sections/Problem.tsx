import { Reveal } from '../ui/Reveal'
import { FactoryFlow } from '../ui/FactoryFlow'
import { VideoCue } from '../ui/VideoCue'
import { problem, problemVideo } from '@/content'
import { useSectionTracking } from '@/hooks'

// The heading ends on its strongest words, so they are set apart.
const headingLead = problem.heading.slice(0, problem.heading.length - problem.punch.length).trim()

/**
 * The complication: the factory builds everything it is fed, and the business pays for it.
 * White, after the navy of "Why now". The picture carries the section; the answer waits for the approach.
 */
export function Problem() {
  const sectionRef = useSectionTracking('problem')

  return (
    <section
      ref={sectionRef}
      id="problem"
      data-testid="problem-section"
      className="sheet scroll-mt-16 overflow-hidden bg-cream px-6 pb-24 pt-24 text-text-primary md:pb-32 md:pt-32"
    >
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <h2 className="font-heading text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.12] tracking-tight [text-wrap:balance]">
            <span className="text-text-muted">{headingLead}</span>{' '}
            <span className="block">
              <span data-testid="problem-punch" className="rust-mark -rotate-[1.5deg]">
                {problem.punch}
              </span>
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-[17px] leading-relaxed text-text-secondary [text-wrap:balance] md:mt-9 md:text-[22px]">
            {problem.introduction}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 md:mt-16">
          <FactoryFlow />
        </Reveal>

        <Reveal className="mt-12 md:mt-16">
          <p className="font-heading text-[22px] font-semibold leading-tight text-text-primary md:text-[28px]">{problem.verdict}</p>
          <VideoCue video={problemVideo} testId="problem-video" className="mt-4 md:mt-5" />
        </Reveal>
      </div>
    </section>
  )
}
