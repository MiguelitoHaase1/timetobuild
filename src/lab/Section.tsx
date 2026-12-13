import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import type { SiteVideo } from '@/content'
import { useAnalytics, useMediaQuery, useSectionTracking } from '@/hooks'
import { VideoFigure } from './VideoFigure'

const SHOW_LESS = 'Show less'

/** Up to this width .ln-split has no room for two columns, so the picture stands between the button and the detail. */
const ONE_COLUMN = '(max-width: 1029px)'

interface SectionProps {
  id: string
  testId: string
  /** The name of this section in the analytics. */
  trackAs: string
  /** What this section is for. */
  label: string
  heading: ReactNode
  sentence: string
  /** The button that unfolds the section. */
  explore: string
  /** The one part that speaks up: its closed part stands on a yellow band, and needs no line above it. */
  loud?: boolean
  video?: SiteVideo
  /** The line drawing on the closed video. Without a video it stands there as a picture, over its caption. */
  cover?: ReactNode
  caption?: string
  /** What unfolds. Not in the page until the button is tapped. */
  children: ReactNode
}

/**
 * One of the four parts of the story, closed: label, claim, one sentence, a button, and Michael's video or a drawing beside it.
 * The button unfolds the detail under it. The same button, or the one at the end of the detail, folds it up again.
 * In one column the picture goes away while the detail is open, so there is one thing to look at. A playing video stops.
 */
export function Section({ id, testId, trackAs, label, heading, sentence, explore, loud, video, cover, caption, children }: SectionProps) {
  const sectionRef = useSectionTracking(trackAs)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const returnToTop = useRef(false)
  const { trackEvent, EVENTS } = useAnalytics()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const oneColumn = useMediaQuery(ONE_COLUMN)
  const showPicture = !(open && oneColumn)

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
    sectionRef.current?.scrollIntoView?.({ block: 'start' })
  }, [open, sectionRef])

  return (
    <section ref={sectionRef} id={id} data-testid={testId} className={loud ? 'ln-section' : 'ln-section ln-ruled'}>
      <div className={loud ? 'ln-split ln-band' : 'ln-split'}>
        <div className="ln-stack ln-split__wide">
          <p data-testid="story-step" className="ln-label">{label}</p>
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
        {showPicture && video && <VideoFigure video={video} testId={`${id}-video`} cover={cover} />}
        {showPicture && !video && cover && (
          <figure className="ln-figure" data-testid={`${id}-picture`}>
            <div className="ln-figure__frame"><div className="ln-cover__art h-full py-3">{cover}</div></div>
            <figcaption>{caption}</figcaption>
          </figure>
        )}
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
