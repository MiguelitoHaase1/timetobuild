import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { OutcomeConveyor } from '../ui/OutcomeConveyor'
import { motion } from 'framer-motion'
import { useVideoToggle, VIDEO_EASE } from '../ui/useVideoToggle'
import { hero, heroVideo } from '@/content'
import type { SiteVideo } from '@/content'
import { useSectionTracking } from '@/hooks'

// The heading ends on the words that carry the promise, so they get the coral underline.
const headingLead = hero.heading.slice(0, hero.heading.length - hero.headingAccent.length)
// On wide screens the headline breaks before " to ", so it reads as two halves: from one factory, to the other.
const breakAt = headingLead.indexOf(' to ')
const headingFrom = breakAt > 0 ? headingLead.slice(0, breakAt) : headingLead
const headingTo = breakAt > 0 ? headingLead.slice(breakAt) : ''

const GROW = { duration: 0.45, ease: VIDEO_EASE }

/**
 * The paragraph, with Michael saying it beside it: the video's own first picture of him sits to its left.
 * Tap the picture and it grows into the player, which starts on that same frame; the paragraph moves under it.
 * The close button above the player, or Escape, shrinks it back. It never plays on its own.
 * Reduced motion: it simply opens and closes.
 */
function HeroVideoLine({ video, text }: { video: SiteVideo | null; text: string }) {
  const { open, toggle, onKeyDown, reduceMotion, boxRef, toggleRef, videoRef, playerId, frameId, src } = useVideoToggle(video)
  const shared = reduceMotion ? {} : { layoutId: frameId, transition: GROW }
  const moves = reduceMotion ? {} : { layout: true, transition: GROW }

  if (!video) {
    return <p className="mx-auto max-w-2xl text-xl leading-relaxed text-text-secondary md:text-[22px]">{text}</p>
  }

  return (
    <div
      ref={boxRef}
      data-testid="hero-video-line"
      onKeyDown={onKeyDown}
      className={`mx-auto flex ${open ? 'max-w-3xl flex-col items-center gap-6' : 'max-w-2xl items-center gap-4 md:gap-6'}`}
    >
      {open ? (
        <div id={playerId} className="w-full text-left">
          <button
            ref={toggleRef}
            type="button"
            aria-expanded="true"
            aria-controls={playerId}
            aria-label={`Close video: ${video.label}`}
            onClick={toggle}
            className="mb-3 flex w-full items-center justify-between gap-4 rounded-card px-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            <span>
              <span className="block text-[15px] font-semibold leading-tight text-text-primary md:text-[16px]">{video.label}</span>
              <span className="mt-1 block text-[13px] leading-snug text-text-secondary">Tap here or press Esc to close</span>
            </span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-coral" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <motion.div {...shared} style={{ borderRadius: 16 }} className="aspect-video overflow-hidden bg-text-primary shadow-subtle">
            {/* `layout` keeps the picture undistorted while its frame grows from portrait to wide. */}
            <motion.video
              {...moves}
              ref={videoRef}
              data-testid="hero-video-player"
              aria-label={video.title}
              src={src}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      ) : (
        <button
          ref={toggleRef}
          type="button"
          aria-expanded="false"
          aria-controls={playerId}
          aria-label={`Play video: ${video.label}`}
          onClick={toggle}
          className="group relative w-[84px] shrink-0 rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 md:w-[112px]"
        >
          {/* The video's first picture of Michael, cropped to a portrait so it stands as tall as the words beside it. */}
          <motion.div {...shared} style={{ borderRadius: 12 }} className="aspect-[4/5] overflow-hidden shadow-subtle ring-1 ring-black/5">
            <motion.img
              {...moves}
              data-testid="hero-video-still"
              src={video.poster}
              alt=""
              width={112}
              height={140}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
            />
          </motion.div>
          <span className="absolute bottom-1.5 left-1.5 rounded bg-black/60 px-1 py-0.5 text-[10px] font-semibold leading-none text-white">
            {video.length}
          </span>
          <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-coral text-white ring-2 ring-white transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
        </button>
      )}
      <motion.p
        {...moves}
        className={`text-[17px] leading-relaxed text-text-secondary md:text-[22px] ${open ? 'max-w-2xl text-center' : 'text-left'}`}
      >
        {text}
      </motion.p>
    </div>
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
        </Reveal>

        <Reveal delay={0.1}>
          <HeroVideoLine video={heroVideo} text={hero.paragraphs.join(' ')} />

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
