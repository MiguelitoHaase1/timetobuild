import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { INK, SHEET, YELLOW } from '@/components/ui/drawingColours'
import { spokenLength } from '@/components/ui/useVideoToggle'
import { podcast } from '@/content'
import { clock, usePodcast } from './usePodcast'

const ink = { fill: 'none', stroke: INK, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** A steering wheel and a pot on the boil: where this is meant to be heard. */
function CarOrCooking() {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 44" className="ln-listen__art" {...ink}>
      <path fillRule="evenodd" fill={YELLOW} d="M21 3a19 19 0 1 0 0 38a19 19 0 1 0 0-38zM21 9.5a12.5 12.5 0 1 1 0 25a12.5 12.5 0 1 1 0-25z" />
      <circle cx="21" cy="22" r="3.6" fill={SHEET} />
      <path d="M8.5 22h8.9M24.6 22h8.9M21 25.6v8.9" />
      <path d="M56 21h32v13a4 4 0 0 1-4 4H60a4 4 0 0 1-4-4z" fill={YELLOW} />
      <path d="M52 21h40M56 27h-4M88 27h4" />
      <path d="M64 15c-2.4-3 2.4-4.500 0-7.500M72 15c-2.400-3 2.400-4.500 0-7.500M80 15c-2.400-3 2.400-4.500 0-7.500" />
    </svg>
  )
}

const PlayIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6 4v16l14-8z" /></svg>
)
const PauseIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
)

/**
 * The podcast under the Shakespeare quote, where Michael put it (13 Dec 2026): the short version of the page for the car or the kitchen.
 * Closed it is two lines and one button. Once it plays it is a player: pause, 15 seconds back and forward, a seek bar.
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
        <p className="ln-listen__text ln-listen__words"><span>{podcast.invite}</span> <span>{podcast.offer}</span></p>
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

      <CarOrCooking />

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
