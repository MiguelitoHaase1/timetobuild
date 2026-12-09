import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { OutcomeConveyor } from '../ui/OutcomeConveyor'
import { hero, heroVideo } from '@/content'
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
      {/* Soft coral glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[820px] max-w-none -translate-x-1/2 rounded-full bg-coral/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <Eyebrow className="mb-5">{hero.eyebrow}</Eyebrow>
          <SectionHeading level={1} centered className="display-heading mb-5 text-[clamp(2.75rem,7.4vw,5rem)]">
            {headingFrom}
            <br className="hidden md:block" />
            {headingTo}
            <span className="heading-accent whitespace-nowrap">{hero.headingAccent}</span>
          </SectionHeading>
          <OutcomeConveyor label={hero.illustrationLabel} className="mb-4 max-w-[720px]" />
          <HeroVideo video={heroVideo} className="mb-8" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-text-secondary md:text-[22px]">
            {hero.paragraphs.join(' ')}
          </p>

          <p className="mx-auto mt-4 max-w-3xl font-serif text-2xl font-semibold leading-snug text-text-primary md:text-[32px]">
            {hero.punchline}
          </p>
        </Reveal>
      </div>

      {/* The way on: a quiet link into the next section. */}
      <a
        href="#why"
        data-testid="hero-scroll-cue"
        className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.18em] text-text-secondary transition-colors duration-hover hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4"
      >
        {hero.scrollCue}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-coral motion-safe:animate-bounce"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
    </section>
  )
}
