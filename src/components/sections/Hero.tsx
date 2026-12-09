import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { ToolLogos } from '../ui/ToolLogos'
import { OutcomeConveyor } from '../ui/OutcomeConveyor'
import { contact, hero, michael } from '@/content'
import { useAnalytics, useSectionTracking } from '@/hooks'

// The heading ends on the words that carry the promise, so they get the coral underline.
const headingLead = hero.heading.slice(0, hero.heading.length - hero.headingAccent.length)
// On wide screens the headline breaks before " to ", so it reads as two halves: from one factory, to the other.
const breakAt = headingLead.indexOf(' to ')
const headingFrom = breakAt > 0 ? headingLead.slice(0, breakAt) : headingLead
const headingTo = breakAt > 0 ? headingLead.slice(breakAt) : ''

export function Hero() {
  const sectionRef = useSectionTracking('hero')
  const { trackEvent, EVENTS } = useAnalytics()

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream px-6 pb-24 pt-20"
    >
      {/* Soft coral glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[820px] max-w-none -translate-x-1/2 rounded-full bg-coral/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <Eyebrow className="mb-5">{hero.eyebrow}</Eyebrow>
          <SectionHeading level={1} centered className="display-heading mb-5 text-[clamp(2.75rem,8vw,5.5rem)]">
            {headingFrom}
            <br className="hidden md:block" />
            {headingTo}
            <span className="heading-accent whitespace-nowrap">{hero.headingAccent}</span>
          </SectionHeading>
          <OutcomeConveyor label={hero.illustrationLabel} className="mb-5 max-w-[760px]" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-text-secondary md:text-[22px]">
            {hero.paragraphs.join(' ')}
          </p>

          <p className="mx-auto mt-6 max-w-3xl font-serif text-2xl font-semibold leading-snug text-text-primary md:text-[32px]">
            {hero.punchline}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          {/* Michael and the one thing to do: talk to him. */}
          <div data-testid="hero-cta" className="mt-8 flex items-center justify-center gap-4">
            <img
              src={michael.photo}
              alt={contact.name}
              className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-coral/40"
            />
            <a
              href={contact.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center"
              onClick={() => trackEvent(EVENTS.CTA_CLICK_BOOKING, { location: 'hero' })}
            >
              {hero.primaryCta}
            </a>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-text-secondary">{hero.ledBy}</p>

          <ToolLogos label={hero.toolsLabel} limit={6} className="mt-16" />
        </Reveal>
      </div>
    </section>
  )
}
