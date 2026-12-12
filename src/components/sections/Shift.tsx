import { BloomField } from '../ui/BloomField'
import { SoftwareFactory } from '../ui/SoftwareFactory'
import { StorySection } from '../ui/StorySection'
import { ToolLogos } from '../ui/ToolLogos'
import { shift } from '@/content'

/**
 * The situation: everyone is building a software factory. Navy, like a factory floor at night.
 * The button opens the line, the drawing and the tools.
 */
export function Shift() {
  return (
    <StorySection
      id="why"
      testId="why-section"
      trackAs="shift"
      tone="navy"
      part={1}
      label={shift.label}
      heading={shift.heading}
      sentence={shift.sentence}
      explore={shift.expand}
      mark="factory"
      // The film's "a thousand flowers bloom" dot field.
      backdrop={<BloomField className="h-full w-full" />}
    >
      <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-white/75 md:text-xl">{shift.introduction}</p>
      {/* The drawing needs more room than the text. */}
      <div className="mx-auto mt-12 max-w-7xl md:mt-16">
        <SoftwareFactory />
        <ToolLogos label={shift.toolsLabel} limit={6} tone="dark" className="mt-10 md:mt-12" />
      </div>
    </StorySection>
  )
}
