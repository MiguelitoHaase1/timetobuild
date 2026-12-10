import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { OutcomeConveyor } from '../ui/OutcomeConveyor'
import { ListenPill } from '../ui/ListenPill'
import { hero, heroAudio, heroVideo } from '@/content'
import type { HeroVideo as HeroVideoContent } from '@/content'
import { useSectionTracking } from '@/hooks'

// The heading ends on the words that carry the promise, so they get the coral underline.
const headingLead = hero.heading.slice(0, hero.heading.length - hero.headingAccent.length)
// On wide screens the headline breaks before " to ", so it reads as two halves: from one factory, to the other.
const breakAt = headingLead.indexOf(' to ')
const headingFrom = breakAt > 0 ? headingLead.slice(0, breakAt) : headingLead
const headingTo = breakAt > 0 ? headingLead.slice(breakAt) : ''

/**
 * The slot for the hero video. It renders nothing until `heroVideo` is set in content/hero.ts.
 * It sits under the conveyor drawing. To let the video take the drawing's place, render it there instead.
 */
export function HeroVideo({ video, className = '' }: { video: HeroVideoContent | null; className?: string }) {
  if (!video) return null
  return (
    <video
      data-testid="hero-video"
      aria-label={video.title}
      src={video.src}
      poster={video.poster}
      controls
      playsInline
      preload="none"
      className={`mx-auto block aspect-video w-full max-w-3xl rounded-panel bg-text-primary shadow-subtle ${className}`.trim()}
    />
  )
}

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
          <HeroVideo video={heroVideo} className="mb-8" />
          <ListenPill audio={heroAudio} className="mb-7" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-text-secondary md:text-[22px]">
            {hero.paragraphs.join(' ')}
          </p>

          {/* Set as a quote, and pinned on someone who never shipped code. His portrait makes the joke plain. */}
          <figure
            data-testid="hero-quote"
            className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-5 px-6 md:mt-10 md:flex-row md:items-center md:gap-8 md:text-left"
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
