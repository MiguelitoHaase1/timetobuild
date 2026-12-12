import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import type { SiteVideo } from '@/content'
import { useAnalytics, usePrefersReducedMotion, useSectionTracking } from '@/hooks'
import { VideoFigure } from './VideoFigure'

const SHOW_LESS = 'Show less'

/** The notebook's own names for the four parts of the story, in the order they always come. */
export const ENTRY_PARTS = {
  observation: 'O. Observation',
  hypothesis: 'H. Hypothesis',
  method: 'M. Method',
  results: 'R. Results',
} as const

interface SectionProps {
  id: string
  testId: string
  /** The name of this section in the analytics. */
  trackAs: string
  part: keyof typeof ENTRY_PARTS
  /** What this section is for, beside the notebook's label. */
  label: string
  heading: ReactNode
  sentence: string
  /** The button that unfolds the section. */
  explore: string
  video?: SiteVideo
  /** The line drawing on the closed video. */
  cover?: ReactNode
  /** What unfolds. Not in the page until the button is tapped. */
  children: ReactNode
}

/**
 * One of the four parts of the story, closed: label, claim, one sentence, a button, and Michael's video beside it.
 * The button unfolds the detail under it. The same button, or the one at the end of the detail, folds it up again.
 */
export function Section({ id, testId, trackAs, part, label, heading, sentence, explore, video, cover, children }: SectionProps) {
  const sectionRef = useSectionTracking(trackAs)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const returnToTop = useRef(false)
  const reduceMotion = usePrefersReducedMotion()
  const { trackEvent, EVENTS } = useAnalytics()
  const [open, setOpen] = useState(false)
  const panelId = useId()

  const toggle = () => {
    if (!open) trackEvent(EVENTS.SECTION_EXPLORE, { section: trackAs })
    setOpen(!open)
  }

  // Folding up from the far end would leave the reader somewhere further down the page, so go back to the headline.
  const closeFromEnd = () => {
    returnToTop.current = true
    setOpen(false)
  }
  useEffect(() => {
    if (open || !returnToTop.current) return
    returnToTop.current = false
    toggleRef.current?.focus({ preventScroll: true })
    sectionRef.current?.scrollIntoView?.({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [open, reduceMotion, sectionRef])

  return (
    <section ref={sectionRef} id={id} data-testid={testId} className="ln-section scroll-mt-8">
      <div className="ln-split">
        <div className="ln-stack ln-split__wide">
          <div data-testid="story-step" className="ln-label-row">
            <span className="ln-label">{ENTRY_PARTS[part]}</span>
            <span className="ln-label-row__note">{label}</span>
          </div>
          <h2 className="ln-h2">{heading}</h2>
          <p data-testid="story-sentence" className="ln-measure">{sentence}</p>
          <div className="ln-actions mt-2">
            <button
              ref={toggleRef}
              type="button"
              data-testid="story-toggle"
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? `${SHOW_LESS}: ${label}` : undefined}
              onClick={toggle}
              className="ln-btn ln-btn--ghost text-left"
            >
              {open ? SHOW_LESS : explore} <span aria-hidden="true">{open ? '↑' : '↓'}</span>
            </button>
          </div>
        </div>
        {video && <VideoFigure video={video} testId={`${id}-video`} cover={cover} />}
      </div>

      {/* Always in the page, so aria-controls has something to point at. Empty until the tap. */}
      <div id={panelId}>
        {open && (
          <div className="ln-panel mt-6">
            {children}
            <button
              type="button"
              data-testid="story-close"
              aria-label={`${SHOW_LESS}: ${label}`}
              onClick={closeFromEnd}
              className="ln-mono ln-link min-h-[44px] self-start"
            >
              {SHOW_LESS} <span aria-hidden="true">↑</span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
