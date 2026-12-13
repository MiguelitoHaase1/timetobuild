import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MutableRefObject } from 'react'
import { INK, SHEET, YELLOW } from '@/components/ui/drawingColours'
import { spokenLength } from '@/components/ui/useVideoToggle'
import { podcast } from '@/content'
import { useAnalytics, useMediaQuery } from '@/hooks'
import { clock, usePodcast } from './usePodcast'

const ink = { fill: 'none', stroke: INK, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** When the podcast fits, drawn like the page's other drawings: thin ink strokes, yellow for people and things. In the order of podcast.moments. */
const MOMENTS = [
  // A car, from the side.
  <>
    <path d="M3.5 26.500v-6.500l5-1.500 5-8.500h16.500l6.500 8 6.500 2a2 2 0 0 1 1.500 2v4.500z" fill={YELLOW} />
    <path d="M15.500 13l-3.500 6h9.500v-6zM24.500 13v6h9l-5-6z" fill={SHEET} />
    <circle cx="13" cy="27" r="4.500" fill={SHEET} />
    <circle cx="35" cy="27" r="4.500" fill={SHEET} />
  </>,
  // Somebody walking.
  <>
    <circle cx="25" cy="6" r="3.600" fill={YELLOW} />
    <path d="M24.500 12l-2 10.500" />
    <path d="M22.500 22.500l5 5 1 6.500M22.500 22.500l-2.500 6-5 4.500" />
    <path d="M24.500 13.500l-6 3.500-1 5M24.500 13.500l4.500 5 5 1" />
  </>,
  // A bicycle.
  <>
    <circle cx="10.500" cy="25" r="8" />
    <circle cx="37.500" cy="25" r="8" />
    <path d="M18 12h13l-8.500 13z" fill={YELLOW} />
    <path d="M10.500 25h12M10.500 25l7.500-13M31 12l6.500 13" />
    <path d="M18 12l-1-3.500M14 8.500h6.500M31 12l-1.200-4.500h4.200" />
  </>,
  // A pot on the boil.
  <>
    <path d="M10 17h28v12a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill={YELLOW} />
    <path d="M7 17h34M10 22.500H6.500M38 22.500h3.500" />
    <path d="M17 12.500c-2.200-2.700 2.200-4 0-6.700M24 12.500c-2.200-2.700 2.200-4 0-6.700M31 12.500c-2.200-2.700 2.200-4 0-6.700" />
  </>,
]

/** Four small drawings with a word under each. A list to read, not buttons: no frames, nothing to press. */
function Moments() {
  return (
    <ul className="ln-listen__moments" data-testid="podcast-moments">
      {podcast.moments.map((moment, index) => (
        <li key={moment}>
          <svg aria-hidden="true" viewBox="0 0 48 36" width="32" height="24" {...ink} strokeWidth={2}>{MOMENTS[index]}</svg>
          {moment}
        </li>
      ))}
    </ul>
  )
}

/** Where the browser keeps that the reader closed the box. It stays closed on the next visit, until the line under the footer brings it back. */
const BOX_KEY = 'ttb-podcast-player'

// Storage can throw, in private mode for one. Then the x holds for this visit only.
const wasClosed = () => {
  try {
    return window.localStorage.getItem(BOX_KEY) === 'closed'
  } catch {
    return false
  }
}
const remember = (closed: boolean) => {
  try {
    if (closed) window.localStorage.setItem(BOX_KEY, 'closed')
    else window.localStorage.removeItem(BOX_KEY)
  } catch {
    // Nowhere to keep it.
  }
}

const PlayIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6 4v16l14-8z" /></svg>
)
const PauseIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
)

/** Kept outside the box, so a phone that is turned on its side and back doesn't count twice or forget the x. */
interface BoxProps {
  onStarted: () => void
  closed: boolean
  setClosed: (closed: boolean) => void
  counted: MutableRefObject<boolean>
}

/** Room for the box under the footer before it has been measured. */
const BOX_HEIGHT = 104

/**
 * The podcast: the short version of the page for when you can't look. Phones only, and nowhere else on the page (Michael, 13 Dec 2026:
 * "a frozen thing you can X out from the beginning, and only for mobile").
 * A small box fixed to the bottom of the screen, on the videos' sheet and frame. It is there from the first moment and never slides in:
 * a box that is part of the page from the start interrupts nobody, and it is the only place the podcast can be found.
 * Before play: four drawings that say when it fits, one line, a play button, an x. Once it plays, the same box is the player.
 * The x stops the sound and closes the box, for this visit and the next. One line under the footer brings it back.
 * Under the footer there is as much empty room as the box is tall, so everything on the page can be scrolled clear of it.
 */
function PodcastBox({ onStarted, closed, setClosed, counted }: BoxProps) {
  const { trackEvent, EVENTS } = useAnalytics()
  const { audioProps, started, playing, loading, failed, time, duration, play, pause, stop, seek, skip } = usePodcast()
  const [height, setHeight] = useState(BOX_HEIGHT)
  const boxRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  /** Where the focus goes after the box has closed or come back: the reader pressed something that is gone now. */
  const focusNext = useRef<'toggle' | 'back' | null>(null)

  useEffect(() => {
    if (started) onStarted()
  }, [started, onStarted])

  // Counted once a visit, and only when the box is really there.
  useEffect(() => {
    if (closed || counted.current) return
    counted.current = true
    trackEvent(EVENTS.PODCAST_BOX_SHOWN)
  }, [closed, counted, trackEvent, EVENTS])

  // The box grows when it plays. The empty room under the footer follows it.
  useLayoutEffect(() => {
    const box = boxRef.current
    if (!box) return
    const measure = () => setHeight(box.offsetHeight || BOX_HEIGHT)
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const watcher = new ResizeObserver(measure)
    watcher.observe(box)
    return () => watcher.disconnect()
  }, [closed, started])

  useEffect(() => {
    const next = focusNext.current
    focusNext.current = null
    if (next === 'toggle') toggleRef.current?.focus({ preventScroll: true })
    if (next === 'back') backRef.current?.focus({ preventScroll: true })
  }, [closed])

  const close = () => {
    trackEvent(EVENTS.PODCAST_BOX_CLOSED, { playing })
    // A sound with no control on the screen is worse than no sound.
    stop()
    focusNext.current = 'back'
    remember(true)
    setClosed(true)
  }

  const bringBack = () => {
    trackEvent(EVENTS.PODCAST_BOX_REOPENED)
    focusNext.current = 'toggle'
    remember(false)
    setClosed(false)
  }

  const length = clock(duration)
  const toggleName = playing ? podcast.pause : started ? podcast.play : `${podcast.listen}: ${podcast.title} (${spokenLength(podcast.length)})`
  const note = failed ? podcast.failed : loading ? podcast.loading : podcast.locked
  // "7 minutes" stays together: a line that ends on the number reads badly.
  const invite = podcast.invite.replace(/(\d) /g, '$1\u00a0')

  return (
    <>
      {/* Always here, also while the box is closed, so the place in the podcast is kept. It asks for nothing before the first play. */}
      <audio {...audioProps} data-testid="podcast-audio" />

      {closed ? (
        <button ref={backRef} type="button" onClick={bringBack} data-testid="podcast-back" className="ln-listen__back">
          <PlayIcon />
          {podcast.bringBack}
        </button>
      ) : (
        <>
          <div aria-hidden="true" data-testid="podcast-room" className="ln-listen__room" style={{ height: height + 8 }} />
          <aside ref={boxRef} className="ln-listen" data-testid="podcast" data-state={started ? 'open' : 'closed'} aria-label={podcast.label}>
            <div className="ln-listen__row">
              <button ref={toggleRef} type="button" onClick={() => (playing ? pause() : play())} aria-label={toggleName} data-testid="podcast-toggle" className="ln-listen__play">
                {playing ? <PauseIcon /> : <PlayIcon />}
              </button>
              {started ? (
                <>
                  <button type="button" onClick={() => skip(-podcast.skip)} aria-label={podcast.back} className="ln-listen__skip">−{podcast.skip}</button>
                  <button type="button" onClick={() => skip(podcast.skip)} aria-label={podcast.forward} className="ln-listen__skip">+{podcast.skip}</button>
                </>
              ) : (
                <Moments />
              )}
              <button type="button" onClick={close} aria-label={playing ? podcast.stopAndClose : podcast.close} data-testid="podcast-close" className="ln-listen__close">×</button>
            </div>

            {started ? (
              <>
                <div className="ln-listen__seek">
                  <span data-testid="podcast-time">{clock(time)}</span>
                  <input
                    type="range"
                    min={0}
                    max={Math.round(duration)}
                    step={1}
                    value={Math.round(time)}
                    onChange={(event) => seek(Number(event.target.value))}
                    aria-label={podcast.position}
                    aria-valuetext={`${spokenLength(clock(time)) || '0 seconds'} of ${spokenLength(length)}`}
                    style={{ '--played': `${duration ? Math.min(100, (time / duration) * 100) : 0}%` } as CSSProperties}
                  />
                  <span>{length}</span>
                </div>
                <p className={`ln-listen__note ${failed ? 'text-red' : ''}`} role="status" data-testid="podcast-note">{note}</p>
              </>
            ) : (
              <p className="ln-listen__words">{invite}</p>
            )}
          </aside>
        </>
      )}
    </>
  )
}

/** Phones only: from 768px up there is no podcast on the page at all. Once it has started it stays, so turning the phone on its side doesn't cut the sound. */
export function Podcast() {
  const narrow = useMediaQuery('(max-width: 767px)')
  const [started, setStarted] = useState(false)
  const [closed, setClosed] = useState(wasClosed)
  const counted = useRef(false)
  const onStarted = useRef(() => setStarted(true)).current
  return narrow || started ? <PodcastBox {...{ onStarted, closed, setClosed, counted }} /> : null
}
