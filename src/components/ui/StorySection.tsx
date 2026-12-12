import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { SiteVideo } from '@/content'
import { useAnalytics, usePrefersReducedMotion, useSectionTracking } from '@/hooks'
import { Reveal } from './Reveal'
import { StoryMark, type StoryMarkName } from './StoryMark'
import { VideoCue } from './VideoCue'

/** The story has four parts. Each section shows which one it is. */
const PARTS = [1, 2, 3, 4] as const
const SHOW_LESS = 'Show less'

type Tone = 'navy' | 'white' | 'stone' | 'rust'

const LIGHT = {
  label: 'text-ember-deep',
  bar: 'bg-text-primary/[0.14]',
  barOn: 'bg-coral',
  sentence: 'text-text-secondary',
  button: 'border-coral bg-white text-text-primary hover:bg-coral-tint focus-visible:ring-coral',
  focus: 'focus-visible:ring-coral',
}

const TONES: Record<Tone, typeof LIGHT & { section: string; panel: string }> = {
  navy: {
    section: 'bg-charcoal text-white',
    panel: '',
    label: 'text-white',
    bar: 'bg-white/[0.27]',
    barOn: 'bg-[#E8795A]',
    sentence: 'text-white/75',
    button: 'border-white/35 bg-white/[0.06] text-white hover:bg-white/[0.14] focus-visible:ring-white focus-visible:ring-offset-charcoal',
    focus: 'focus-visible:ring-white',
  },
  white: { ...LIGHT, section: 'bg-cream text-text-primary', panel: '', button: `${LIGHT.button} focus-visible:ring-offset-cream` },
  stone: { ...LIGHT, section: 'bg-cream-panel text-text-primary', panel: '', button: `${LIGHT.button} focus-visible:ring-offset-cream-panel` },
  rust: {
    section: 'bg-coral text-white',
    // The outcomes are posters in navy and rust, so they open on white.
    panel: 'bg-cream text-text-primary',
    label: 'text-white',
    bar: 'bg-white/[0.27]',
    barOn: 'bg-white',
    sentence: 'text-white',
    button: 'border-white bg-white text-text-primary hover:bg-coral-tint focus-visible:ring-white focus-visible:ring-offset-coral',
    // Used by the button at the end of the panel, which is white.
    focus: 'focus-visible:ring-coral',
  },
}

interface StorySectionProps {
  id: string
  testId: string
  /** The name of this section in the analytics. */
  trackAs: string
  tone: Tone
  part: (typeof PARTS)[number]
  /** The small line above the headline: what this section is for. */
  label: string
  heading: ReactNode
  sentence: string
  /** The button that unfolds the section. */
  explore: string
  mark: StoryMarkName
  video?: SiteVideo
  /** Behind everything, such as the dots in "Why now". */
  backdrop?: ReactNode
  /** What unfolds. Not in the page until the button is tapped. */
  children: ReactNode
}

/**
 * One of the four parts of the story, closed: a small label with a progress bar, the headline, one sentence,
 * a button and Michael's video as one line. Read on their own, the four tell the whole story (Michael, 12 Dec 2026).
 * The button unfolds the detail under it. The same button, or the one at the end of the detail, folds it up again.
 */
export function StorySection({
  id,
  testId,
  trackAs,
  tone,
  part,
  label,
  heading,
  sentence,
  explore,
  mark,
  video,
  backdrop,
  children,
}: StorySectionProps) {
  const sectionRef = useSectionTracking(trackAs)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const returnToTop = useRef(false)
  const reduceMotion = usePrefersReducedMotion()
  const { trackEvent, EVENTS } = useAnalytics()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const colours = TONES[tone]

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
    <section ref={sectionRef} id={id} data-testid={testId} className={`sheet scroll-mt-16 overflow-x-clip ${colours.section}`}>
      {/* A fixed height, so the backdrop stays as it is when the section unfolds instead of stretching with it. */}
      {backdrop && <div className="absolute inset-x-0 top-0 z-0 h-[480px] max-h-full overflow-hidden">{backdrop}</div>}

      <div className={`relative z-10 px-6 pt-[clamp(52px,7vw,84px)] ${open && !colours.panel ? '' : 'pb-[clamp(52px,7vw,84px)]'}`}>
        <Reveal className="mx-auto max-w-[820px] text-center">
          <div data-testid="story-step" className={`mb-4 flex flex-col items-center gap-[11px] ${colours.label}`}>
            <span role="img" aria-label={`Part ${part} of ${PARTS.length}`} className="flex gap-[5px]">
              {PARTS.map((step) => (
                <span key={step} data-on={step <= part} className={`h-1 w-[26px] rounded-full ${step <= part ? colours.barOn : colours.bar}`} />
              ))}
            </span>
            <p className="text-[15px] font-semibold leading-[1.3] md:text-[17px]">{label}</p>
          </div>
          <h2 className="font-heading text-[clamp(1.85rem,4.6vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.02em] [text-wrap:balance]">{heading}</h2>
          <p data-testid="story-sentence" className={`mx-auto mt-5 max-w-[33em] text-[17px] leading-normal [text-wrap:balance] md:text-[21px] ${colours.sentence}`}>
            {sentence}
          </p>
          <button
            ref={toggleRef}
            type="button"
            data-testid="story-toggle"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? `${SHOW_LESS}: ${label}` : undefined}
            onClick={toggle}
            className={`mt-[26px] inline-flex min-h-[48px] items-center gap-3 rounded-full border-[1.5px] py-2 pl-3.5 pr-5 text-base font-medium leading-tight transition-colors duration-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${colours.button}`}
          >
            <StoryMark name={mark} />
            {open ? SHOW_LESS : explore}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`h-[17px] w-[17px] shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {video && <VideoCue video={video} testId={`${id}-video`} onRust={tone === 'rust'} className="mt-7" />}
        </Reveal>
      </div>

      {/* Always in the page, so aria-controls has something to point at. Empty until the tap. */}
      <div id={panelId} className="relative z-10">
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`px-6 pb-[clamp(40px,6vw,72px)] pt-[clamp(36px,5vw,60px)] ${colours.panel}`}
          >
            {children}
            <div className="mt-8 text-center">
              <button
                type="button"
                data-testid="story-close"
                aria-label={`${SHOW_LESS}: ${label}`}
                onClick={closeFromEnd}
                className={`min-h-[44px] rounded-button px-4 text-[15.5px] font-medium underline decoration-coral underline-offset-[5px] focus-visible:outline-none focus-visible:ring-2 ${colours.focus}`}
              >
                {SHOW_LESS}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
