import { useEffect, useId, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { SlideDeck } from './SlideDeck'
import { heroSlides } from '@/content'
import { usePrefersReducedMotion } from '@/hooks'

/**
 * The eight slides, closed: one outlined button under the hero video, second to the play button. No
 * thumbnail: the slides are red and black and would fight with the first screen.
 * Tap it and the slides open in place under it. The button, the cross or Escape closes them again.
 * Reduced motion: they simply open and close.
 */
export function SlidesCue({ className = '' }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const deckId = useId()

  // Once open, bring the slides into view and put focus on them, so swipes and arrow keys work at once.
  // A video playing in the same section is paused: nobody reads slides and listens at the same time.
  useEffect(() => {
    if (!open) return
    toggleRef.current?.closest('section')?.querySelectorAll('video').forEach((video) => video.pause())
    boxRef.current?.scrollIntoView?.({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
    trackRef.current?.focus({ preventScroll: true })
  }, [open, reduceMotion])

  const close = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  return (
    <div
      data-testid="hero-slides"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') close()
      }}
      className={`mx-auto flex w-full max-w-3xl flex-col items-center ${className}`.trim()}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={deckId}
        onClick={() => (open ? close() : setOpen(true))}
        className="inline-flex min-h-[48px] items-center gap-3 rounded-full border-[1.5px] border-coral bg-white px-5 text-[16px] font-medium text-text-primary transition-colors duration-hover hover:bg-coral-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 md:text-[17px]"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-coral" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="11" height="14" rx="2" />
          <path d="M17.5 7v10M21 9v6" />
        </svg>
        {heroSlides.open}
      </button>

      {/* Always in the page, so aria-controls has something to point at. Empty until the tap. */}
      <div id={deckId} className="w-full">
        {open && (
          <motion.div
            ref={boxRef}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '50% 0%' }}
            className="mx-auto mt-2 w-full max-w-[440px] rounded-[12px] border border-border-medium bg-white p-3 text-left shadow-subtle sm:p-4"
          >
            <div className="flex items-center justify-between gap-3 pb-2 pl-1">
              <p className="text-[13px] leading-snug text-text-secondary">{heroSlides.hint}</p>
              <button
                type="button"
                aria-label={heroSlides.close}
                onClick={close}
                className="-mr-1 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-text-secondary transition-colors duration-hover hover:bg-cream-panel hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <SlideDeck slides={heroSlides.items} trackRef={trackRef} />
          </motion.div>
        )}
      </div>
    </div>
  )
}
