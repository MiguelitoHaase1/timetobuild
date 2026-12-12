import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { OutcomeConveyor } from '../ui/OutcomeConveyor'
import { VideoCue } from '../ui/VideoCue'
import { SlidesCue } from '../ui/SlidesCue'
import { hero, heroVideo } from '@/content'
import { useSectionTracking } from '@/hooks'

// The heading ends on the words that carry the promise, so they get the coral underline.
const headingLead = hero.heading.slice(0, hero.heading.length - hero.headingAccent.length)
// On wide screens the headline breaks before " to ", so it reads as two halves: from one factory, to the other.
const breakAt = headingLead.indexOf(' to ')
const headingFrom = breakAt > 0 ? headingLead.slice(0, breakAt) : headingLead
const headingTo = breakAt > 0 ? headingLead.slice(breakAt) : ''

export function Hero() {
  const sectionRef = useSectionTracking('hero')

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream px-6 pb-20 pt-[72px] md:pb-16"
    >
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <SectionHeading level={1} centered className="display-heading mb-5 text-[clamp(2.75rem,7.4vw,5rem)]">
            {headingFrom}
            <br className="hidden md:block" />
            {headingTo}
            <span className="heading-accent whitespace-nowrap">{hero.headingAccent}</span>
          </SectionHeading>
          <OutcomeConveyor label={hero.illustrationLabel} className="mb-4 max-w-[720px]" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto max-w-2xl text-[17px] leading-relaxed text-text-secondary [text-wrap:balance] md:text-[22px]">{hero.paragraphs.join(' ')}</p>
          <VideoCue video={heroVideo} testId="hero-video" bigPlay className="mt-5 md:mt-6" />
          {/* The same story for people who can't play sound: eight slides, behind one button, second to the play button. */}
          <SlidesCue className="mt-5 md:mt-6" />

          {/* A short rule and room on both sides, so the quote reads as its own section. */}
          <div aria-hidden="true" data-testid="hero-quote-rule" className="mx-auto mt-14 h-px w-16 bg-border-medium md:mt-20" />

          {/* Set as a quote, and pinned on someone who never shipped code. His portrait makes the joke plain. */}
          <figure
            data-testid="hero-quote"
            className="mx-auto mt-14 flex max-w-3xl flex-col items-center gap-5 px-6 md:mt-20 md:flex-row md:items-center md:gap-8 md:text-left"
          >
            <img
              src={hero.punchlinePortrait.src}
              alt={hero.punchlinePortrait.alt}
              width={112}
              height={112}
              loading="lazy"
              className="h-24 w-24 shrink-0 rounded-full object-cover ring-1 ring-border-medium md:h-28 md:w-28"
            />
            <div>
              {/* The type sits on the <p>: the base styles give every <p> the body size. */}
              <blockquote>
                <p className="font-display text-2xl font-normal leading-snug text-text-primary md:text-[30px]">“{hero.punchline}”</p>
              </blockquote>
              <figcaption className="mt-3 font-sans text-[15px] text-text-secondary md:text-[17px]">
                — {hero.punchlineBy}
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>

    </section>
  )
}
