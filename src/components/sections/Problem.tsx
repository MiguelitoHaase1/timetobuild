import { FactoryFlow } from '../ui/FactoryFlow'
import { StorySection } from '../ui/StorySection'
import { problem, problemVideo } from '@/content'

// The heading ends on its strongest words, so they are set apart.
const headingLead = problem.heading.slice(0, problem.heading.length - problem.punch.length).trim()

/**
 * The complication: the factory builds everything it is fed, and the business pays for it.
 * White, after the navy of "Why now". The button opens the picture; the answer waits for the approach.
 */
export function Problem() {
  return (
    <StorySection
      id="problem"
      testId="problem-section"
      trackAs="problem"
      tone="white"
      part={2}
      label={problem.label}
      heading={
        <>
          <span className="text-text-muted">{headingLead}</span>{' '}
          <span data-testid="problem-punch" className="rust-mark -rotate-[1.5deg]">
            {problem.punch}
          </span>
        </>
      }
      sentence={problem.sentence}
      explore={problem.expand}
      mark="bill"
      video={problemVideo}
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="mx-auto mb-8 max-w-[34em] text-[17px] leading-relaxed text-text-secondary [text-wrap:balance] md:mb-12 md:text-xl">{problem.introduction}</p>
        <FactoryFlow />
        <p className="mt-8 font-heading text-[22px] font-semibold leading-tight text-text-primary md:mt-12 md:text-[28px]">{problem.verdict}</p>
      </div>
    </StorySection>
  )
}
