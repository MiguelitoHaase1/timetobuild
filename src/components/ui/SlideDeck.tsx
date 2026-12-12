import { useRef, useState, type MouseEvent, type RefObject } from 'react'
import { useBooking } from '@/hooks'

interface Slide {
  src: string
  alt: string
}

const arrow = (d: string) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

const ring = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral'
const arrowButton =
  'btn-secondary flex h-11 w-11 items-center justify-center !rounded-full !p-0 disabled:pointer-events-none disabled:opacity-30'

/**
 * Square-ish slides, one at a time. Swipe on a phone, arrows or dots anywhere, arrow keys anywhere in the deck.
 * The track scrolls with CSS snap, so a swipe feels native. The last slide opens the booking pop-up.
 */
export function SlideDeck({
  slides,
  trackRef: externalRef,
}: {
  slides: readonly Slide[]
  /** Lets the parent move focus onto the slides when they appear. */
  trackRef?: RefObject<HTMLDivElement>
}) {
  const ownRef = useRef<HTMLDivElement>(null)
  const trackRef = externalRef ?? ownRef
  const [index, setIndex] = useState(0)
  const openBooking = useBooking()
  const last = slides.length - 1

  const goTo = (next: number) => {
    const target = Math.max(0, Math.min(last, next))
    setIndex(target)
    const track = trackRef.current
    const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    track?.scrollTo?.({ left: target * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
  }

  // Keep focus in the deck, so the arrow keys and the parent's Escape go on working: Safari doesn't focus
  // a clicked button, and the arrow at either end disables itself and would drop focus.
  const step = (event: MouseEvent<HTMLButtonElement>, next: number) => {
    goTo(next)
    const atEnd = next === 0 || next === last
    if (atEnd || document.activeElement !== event.currentTarget) trackRef.current?.focus({ preventScroll: true })
  }

  // A swipe moves the track itself: follow it.
  const onScroll = () => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return
    setIndex(Math.round(track.scrollLeft / track.clientWidth))
  }

  return (
    // Width follows the screen height, so the whole 4:5 slide and its controls always fit.
    <div
      className="mx-auto w-full max-w-[min(100%,calc((92vh-200px)*0.8))]"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          goTo(index + 1)
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault()
          goTo(index - 1)
        }
      }}
    >
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Slides"
        tabIndex={0}
        onScroll={onScroll}
        className={`flex snap-x snap-mandatory overflow-x-auto rounded-card [scrollbar-width:none] ${ring} [&::-webkit-scrollbar]:hidden`}
      >
        {slides.map((slide, position) => {
          const image = (
            <img
              src={slide.src}
              alt={slide.alt}
              width={1080}
              height={1350}
              loading={position === 0 ? 'eager' : 'lazy'}
              draggable={false}
              className="block aspect-[4/5] w-full rounded-card bg-[#1B2840] object-contain"
            />
          )
          return (
            <div key={slide.src} className="w-full shrink-0 snap-center" aria-roledescription="slide" aria-label={`${position + 1} of ${slides.length}`}>
              {position === last ? (
                <button type="button" aria-haspopup="dialog" onClick={() => openBooking('slides')} className={`block w-full rounded-card ${ring}`}>
                  {image}
                </button>
              ) : (
                image
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous slide" disabled={index === 0} onClick={(event) => step(event, index - 1)} className={arrowButton}>
          {arrow('M15 6l-6 6 6 6')}
        </button>
        <div className="flex items-center">
          {slides.map((slide, position) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Go to slide ${position + 1}`}
              aria-current={position === index ? 'true' : undefined}
              onClick={(event) => step(event, position)}
              className={`flex h-7 w-6 items-center justify-center rounded-full ${ring}`}
            >
              <span className={`h-2 rounded-full transition-all duration-200 ${position === index ? `w-4 bg-coral` : `w-2 bg-text-primary/20`}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next slide" disabled={index === last} onClick={(event) => step(event, index + 1)} className={arrowButton}>
          {arrow('M9 6l6 6-6 6')}
        </button>
      </div>
      <p data-testid="slide-position" aria-live="polite" className="sr-only">
        Slide {index + 1} of {slides.length}
      </p>
    </div>
  )
}
