import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { INK, SHEET, YELLOW } from '@/components/ui/drawingColours'
import { spokenLength } from '@/components/ui/useVideoToggle'
import { podcast } from '@/content'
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
          <svg aria-hidden="true" viewBox="0 0 48 36" width="48" height="36" {...ink}>{MOMENTS[index]}</svg>
          {moment}
        </li>
      ))}
    </ul>
  )
}

const PlayIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6 4v16l14-8z" /></svg>
)
const PauseIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
)

/**
 * The podcast under the Shakespeare quote, where Michael put it (13 Dec 2026): the short version of the page for when you can't look.
 * It stands on its own sheet with a frame, like the videos, so it reads as something else than the page around it.
 * Four small drawings say when it fits. Closed it is two lines and one button. Once it plays it is a player: pause, 15 seconds back and forward, a seek bar.
 * The <audio> element is always here, so the sound goes on while the reader scrolls, opens sections or locks the phone.
 * When the player has scrolled out of view, a small pause button waits in the bottom corner.
 */
export function Podcast() {
  const { audioProps, started, playing, loading, failed, time, duration, play, pause, seek, skip } = usePodcast()
  const boxRef = useRef<HTMLElement>(null)
  const [away, setAway] = useState(false)
  /** The corner button stays after a pause, a phone call or a lost connection, so the same thumb can start the sound again. */
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const box = boxRef.current
    if (!box || typeof IntersectionObserver === 'undefined') return
    const watcher = new IntersectionObserver((entries) => setAway(!entries[entries.length - 1].isIntersecting))
    watcher.observe(box)
    return () => watcher.disconnect()
  }, [])

  const active = playing || loading
  useEffect(() => {
    if (!away) setHeld(false)
    else if (active) setHeld(true)
  }, [away, active])
  const over = time >= Math.floor(duration)

  const toggle = () => (playing ? pause() : play())
  const length = clock(duration)
  const toggleName = playing ? podcast.pause : started ? podcast.play : `${podcast.listen}: ${podcast.title} (${spokenLength(podcast.length)})`
  const note = failed ? podcast.failed : loading ? podcast.loading : podcast.locked

  return (
    <aside ref={boxRef} className="ln-listen" data-testid="podcast" data-state={started ? 'open' : 'closed'} aria-label={podcast.title}>
      <audio {...audioProps} data-testid="podcast-audio" />

      <Moments />

      {started ? (
        <div className="ln-listen__text">
          <p className="ln-listen__words">{podcast.title}</p>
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
        </div>
      ) : (
        <p className="ln-listen__text ln-listen__words"><span>{podcast.invite}</span>{' '}
          {/* "7-minute" stays on one line: a break after the hyphen reads badly. */}
          <span>{podcast.offer.split(/(\d+-minute)/).map((part, index) => (index % 2 ? <span key={index} className="whitespace-nowrap">{part}</span> : part))}</span></p>
      )}

      <div className="ln-listen__controls">
        <button type="button" onClick={toggle} aria-label={toggleName} data-testid="podcast-toggle" className="ln-listen__toggle">
          <span className="ln-listen__play">
            {playing ? <PauseIcon /> : <PlayIcon />}
            {!started && podcast.listen}
          </span>
          {!started && <span className="ln-listen__length">{podcast.length}</span>}
        </button>
        {started && (
          <>
            <button type="button" onClick={() => skip(-podcast.skip)} aria-label={podcast.back} className="ln-listen__skip">−{podcast.skip}</button>
            <button type="button" onClick={() => skip(podcast.skip)} aria-label={podcast.forward} className="ln-listen__skip">+{podcast.skip}</button>
          </>
        )}
      </div>

      <p className={`ln-listen__note ${failed ? 'text-red' : ''}`} role={started ? 'status' : undefined} data-testid="podcast-note">
        {started ? note : podcast.otherwise}
      </p>

      {away && (active || (held && !over)) && (
        <button
          type="button"
          onClick={toggle}
          aria-label={failed ? podcast.failed : `${playing ? podcast.pause : podcast.play}: ${podcast.title}`}
          data-testid="podcast-corner"
          className="ln-listen__toggle ln-listen__corner"
        >
          <span className="ln-listen__play">{playing ? <PauseIcon /> : <PlayIcon />}</span>
          <span className="ln-listen__length">{failed ? podcast.failedShort : clock(time)}</span>
        </button>
      )}
    </aside>
  )
}
