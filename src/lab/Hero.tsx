import { useEffect, useId, useRef, useState } from 'react'
import { OutcomeConveyor } from '@/components/ui/OutcomeConveyor'
import { SlideDeck } from '@/components/ui/SlideDeck'
import { hero, heroSlides, heroVideo } from '@/content'
import { usePrefersReducedMotion, useSectionTracking } from '@/hooks'
import { VideoFigure } from './VideoFigure'

/** The claim of the whole entry, with the video up front and the same story as eight slides behind a button. */
export function Hero() {
  const sectionRef = useSectionTracking('hero')
  const reduceMotion = usePrefersReducedMotion()
  const [slidesOpen, setSlidesOpen] = useState(false)
  const slidesRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const deckId = useId()

  // Bring the slides into view with the focus on them, and pause the video: nobody reads and listens at the same time.
  useEffect(() => {
    if (!slidesOpen) return
    sectionRef.current?.querySelectorAll('video').forEach((video) => video.pause())
    slidesRef.current?.scrollIntoView?.({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
    trackRef.current?.focus({ preventScroll: true })
  }, [slidesOpen, reduceMotion, sectionRef])

  const closeSlides = () => {
    setSlidesOpen(false)
    toggleRef.current?.focus()
  }

  return (
    <section ref={sectionRef} id="hero" className="ln-section !gap-[26px]">
      <div className="ln-entry-line">Entry 001 · Birkerød · p. 1</div>
      <h1 className="ln-h1">{hero.heading}</h1>

      {/* On a phone the video comes right after the first line. On a wide screen it stands beside it. */}
      <div className="grid gap-6 min-[900px]:grid-cols-2 min-[900px]:grid-rows-[auto_1fr] min-[900px]:gap-x-14">
        <p className="ln-lead">{hero.paragraphs.join(' ')}</p>
        {heroVideo && (
          <div className="min-w-0 min-[900px]:row-span-2">
            <VideoFigure video={heroVideo} testId="hero-video" cover={<OutcomeConveyor label={hero.illustrationLabel} />} />
          </div>
        )}
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={slidesOpen}
          aria-controls={deckId}
          onClick={() => (slidesOpen ? closeSlides() : setSlidesOpen(true))}
          onKeyDown={(event) => slidesOpen && event.key === 'Escape' && closeSlides()}
          className="ln-btn ln-btn--ghost self-start justify-self-start text-left"
        >
          {slidesOpen ? heroSlides.close : heroSlides.open} <span aria-hidden="true">{slidesOpen ? '↑' : '↓'}</span>
        </button>
      </div>

      <div id={deckId}>
        {slidesOpen && (
          <div
            ref={slidesRef}
            data-testid="hero-slides"
            onKeyDown={(event) => event.key === 'Escape' && closeSlides()}
            className="ln-figure max-w-[460px]"
          >
            <div className="border-[1.5px] border-ink bg-sheet p-3 sm:p-4">
              <SlideDeck slides={heroSlides.items} trackRef={trackRef} />
            </div>
            <p className="ln-label-row__note">{heroSlides.hint}</p>
          </div>
        )}
      </div>

      {/* Set as a quote, and pinned on someone who never shipped code. His portrait makes the joke plain. */}
      <figure data-testid="hero-quote" className="mt-6 flex items-center gap-5 border-t border-ink pt-8 sm:gap-8">
        <img
          src={hero.punchlinePortrait.src}
          alt={hero.punchlinePortrait.alt}
          width={112}
          height={112}
          loading="lazy"
          className="ln-photo h-20 w-20 shrink-0 self-start border border-ink object-cover sm:h-28 sm:w-28"
        />
        <div>
          <blockquote className="ln-lead max-w-[620px]">“{hero.punchline}”</blockquote>
          <p className="ln-label-row__note mt-3">— {hero.punchlineBy}</p>
        </div>
      </figure>
    </section>
  )
}
