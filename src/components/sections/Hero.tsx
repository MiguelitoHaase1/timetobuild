import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { ToolLogos } from '../ui/ToolLogos'
import { contact, hero } from '@/content'
import { useAnalytics, useSectionTracking } from '@/hooks'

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
          <SectionHeading level={1} centered className="display-heading mb-10">
            {hero.heading}
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto max-w-2xl space-y-4 text-xl leading-relaxed text-text-secondary md:text-[22px]">
            {hero.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-inherit">
                {paragraph}
              </p>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl font-serif text-2xl font-semibold leading-snug text-text-primary md:text-[32px]">
            {hero.punchline}
          </p>

          <p className="mx-auto mt-8 max-w-2xl text-body leading-relaxed text-text-secondary">{hero.callout}</p>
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
