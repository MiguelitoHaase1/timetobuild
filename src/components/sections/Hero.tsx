import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { ToolLogos } from '../ui/ToolLogos'
import { OutcomeLine } from '../ui/OutcomeLine'
import { contact, hero } from '@/content'
import { useAnalytics, useSectionTracking } from '@/hooks'

// The heading ends on the words that carry the promise, so they get the coral underline.
const headingLead = hero.heading.slice(0, hero.heading.length - hero.headingAccent.length)

export function Hero() {
  const sectionRef = useSectionTracking('hero')
  const { trackEvent, EVENTS } = useAnalytics()

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream px-6 py-24"
    >
      {/* Soft coral glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[820px] max-w-none -translate-x-1/2 rounded-full bg-coral/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <Eyebrow className="mb-6">{hero.eyebrow}</Eyebrow>
          <SectionHeading level={1} centered className="display-heading mb-8">
            {headingLead}
            <span className="heading-accent">{hero.headingAccent}</span>
          </SectionHeading>
          <OutcomeLine from={hero.lineLabels.from} to={hero.lineLabels.to} className="mb-10" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-text-secondary md:text-[22px]">
            {hero.paragraphs.join(' ')}
          </p>

          <p className="mx-auto mt-8 max-w-3xl font-serif text-2xl font-semibold leading-snug text-text-primary md:text-[32px]">
            {hero.punchline}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={contact.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full text-center sm:w-auto"
              onClick={() => trackEvent(EVENTS.CTA_CLICK_BOOKING, { location: 'hero' })}
            >
              {hero.primaryCta}
            </a>
            <a href="#approach" className="btn-secondary w-full text-center sm:w-auto">
              {hero.secondaryCta}
            </a>
          </div>

          <ToolLogos label={hero.toolsLabel} limit={6} className="mt-16" />
        </Reveal>
      </div>
    </section>
  )
}
