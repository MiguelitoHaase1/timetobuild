import { useRef, useState, type RefObject } from 'react'
import { contact } from '@/content'

interface Slide {
  src: string
  alt: string
}

const arrow = (d: string) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

/**
 * Square-ish slides, one at a time. Swipe on a phone, arrows or dots anywhere, arrow keys on the track.
 * The track scrolls with CSS snap, so a swipe feels native. The last slide links to the booking page.
 */
// `dark` is for the slides on a coloured section: cream controls instead of white buttons.
const tones = {
  light: {
    arrow: 'btn-secondary !rounded-full !p-0',
    dot: 'bg-text-primary/20',
    activeDot: 'bg-coral',
    ring: 'focus-visible:ring-coral',
  },
  dark: {
    arrow: 'rounded-full border border-cream/50 text-cream transition-colors duration-hover hover:bg-cream hover:text-ember',
    dot: 'bg-cream/35',
    activeDot: 'bg-cream',
    ring: 'focus-visible:ring-cream',
  },
} as const

export function SlideDeck({
  slides,
  tone = 'light',
  trackRef: externalRef,
}: {
  slides: readonly Slide[]
  tone?: keyof typeof tones
  /** Lets the parent move focus onto the slides when they appear. */
  trackRef?: RefObject<HTMLDivElement>
}) {
  const ownRef = useRef<HTMLDivElement>(null)
  const trackRef = externalRef ?? ownRef
  const style = tones[tone]
  const [index, setIndex] = useState(0)
  const last = slides.length - 1

  const goTo = (next: number) => {
    const target = Math.max(0, Math.min(last, next))
    setIndex(target)
    const track = trackRef.current
    const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    track?.scrollTo?.({ left: target * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
  }

  // A swipe moves the track itself: follow it.
  const onScroll = () => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return
    setIndex(Math.round(track.scrollLeft / track.clientWidth))
  }

  return (
    // Width follows the screen height, so the whole 4:5 slide and its controls always fit.
    <div className="mx-auto w-full max-w-[min(100%,calc((92vh-200px)*0.8))]">
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Slides"
        tabIndex={0}
        onScroll={onScroll}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            goTo(index + 1)
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            goTo(index - 1)
          }
        }}
        className={`flex snap-x snap-mandatory overflow-x-auto rounded-card [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 ${style.ring} [&::-webkit-scrollbar]:hidden`}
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
              className="block aspect-[4/5] w-full rounded-card bg-[#111] object-contain"
            />
          )
          return (
            <div key={slide.src} className="w-full shrink-0 snap-center" aria-roledescription="slide" aria-label={`${position + 1} of ${slides.length}`}>
              {position === last ? (
                <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className={`block rounded-card focus-visible:outline-none focus-visible:ring-2 ${style.ring}`}>
                  {image}
                </a>
              ) : (
                image
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous slide" disabled={index === 0} onClick={() => goTo(index - 1)} className={`flex h-10 w-10 items-center justify-center disabled:pointer-events-none disabled:opacity-30 ${style.arrow}`}>
          {arrow('M15 6l-6 6 6 6')}
        </button>
        <div className="flex items-center">
          {slides.map((slide, position) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Go to slide ${position + 1}`}
              aria-current={position === index ? 'true' : undefined}
              onClick={() => goTo(position)}
              className={`flex h-7 w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 ${style.ring}`}
            >
              <span className={`h-2 rounded-full transition-all duration-200 ${position === index ? `w-4 ${style.activeDot}` : `w-2 ${style.dot}`}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next slide" disabled={index === last} onClick={() => goTo(index + 1)} className={`flex h-10 w-10 items-center justify-center disabled:pointer-events-none disabled:opacity-30 ${style.arrow}`}>
          {arrow('M9 6l6 6-6 6')}
        </button>
      </div>
      <p data-testid="slide-position" aria-live="polite" className="sr-only">
        Slide {index + 1} of {slides.length}
      </p>
    </div>
  )
}
