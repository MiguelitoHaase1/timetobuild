import { useCallback, useEffect, useRef, useState } from 'react'
import { film } from '@/content'
import { useAnalytics, usePrefersReducedMotion } from '@/hooks'
import { FilmDialog } from './FilmDialog'

const saveData = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return connection?.saveData === true
}

/** jsdom and some old browsers return nothing from play(); real ones return a promise that can reject. */
const play = (video: HTMLVideoElement) => {
  try {
    void Promise.resolve(video.play()).catch(() => {})
  } catch {
    // Playback is a nicety. The poster and the controls are still there.
  }
}

const quietButton =
  'inline-flex items-center gap-2 rounded-full border border-border-medium bg-white px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-coral hover:text-coral'

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className: 'size-[18px] shrink-0',
} as const

const SpeakerOn = () => (
  <svg {...iconProps}>
    <path d="M11 5 6 9H2v6h4l5 4z" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
)
const SpeakerOff = () => (
  <svg {...iconProps}>
    <path d="M11 5 6 9H2v6h4l5 4z" />
    <path d="m22 9-6 6M16 9l6 6" />
  </svg>
)
const PlayIcon = () => (
  <svg {...iconProps} fill="currentColor" stroke="none">
    <path d="M7 4.5v15l12-7.5z" />
  </svg>
)
const ExpandIcon = () => (
  <svg {...iconProps}>
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
)

/**
 * Michael's one-minute film at the top of the page. It starts on its own, muted and looping,
 * so a visitor only has to turn the sound on. Turning the sound on starts it from the top.
 * With reduced motion or data saver it waits as a poster with a play button.
 */
export function OpeningFilm() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [still] = useState(() => reducedMotion || saveData())
  const [started, setStarted] = useState(!still)
  const [sound, setSound] = useState(false)
  const [dialog, setDialog] = useState<{ open: boolean; startAt: number }>({ open: false, startAt: 0 })
  const { trackEvent, EVENTS } = useAnalytics()

  // React sets `muted` as a property only. Set it before autoplay is judged, then start.
  useEffect(() => {
    const video = videoRef.current
    if (!video || still) return
    video.muted = true
    if (video.paused) play(video)
  }, [still])

  const turnSoundOn = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = false
    video.currentTime = 0
    play(video)
    setSound(true)
    setStarted(true)
    trackEvent(EVENTS.FILM_SOUND_ON, { location: 'opening' })
  }

  const turnSoundOff = () => {
    if (videoRef.current) videoRef.current.muted = true
    setSound(false)
  }

  const openFullScreen = () => {
    const video = videoRef.current
    const startAt = video && sound ? video.currentTime : 0
    video?.pause()
    trackEvent(EVENTS.FILM_OPEN, { location: 'opening' })
    setDialog({ open: true, startAt })
  }

  const closeFullScreen = useCallback(() => {
    trackEvent(EVENTS.FILM_CLOSE, { location: 'opening' })
    setDialog({ open: false, startAt: 0 })
    const video = videoRef.current
    if (!video || still) return
    // Back on the page it carries on quietly.
    video.muted = true
    setSound(false)
    play(video)
  }, [trackEvent, EVENTS, still])

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="relative overflow-hidden rounded-panel border border-border-light bg-cream shadow-subtle">
        <video
          ref={videoRef}
          data-testid="opening-film"
          src={film.src}
          poster={film.poster}
          title={film.title}
          aria-label={film.title}
          muted={!sound}
          autoPlay={!still}
          loop={!sound}
          playsInline
          controls={sound}
          preload={still ? 'none' : 'metadata'}
          onVolumeChange={(e) => setSound(!e.currentTarget.muted)}
          onClick={sound ? undefined : turnSoundOn}
          className={`block aspect-video w-full bg-cream ${sound ? '' : 'cursor-pointer'}`}
        />

        {!started && (
          <button
            type="button"
            onClick={turnSoundOn}
            aria-label={`${film.play} (${film.length})`}
            className="group absolute inset-0 flex items-center justify-center bg-[#141413]/10 transition-colors hover:bg-[#141413]/20"
          >
            <span className="flex size-20 items-center justify-center rounded-full bg-coral text-white shadow-xl transition-transform group-hover:scale-105 motion-reduce:transition-none">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 size-8" fill="currentColor">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </span>
          </button>
        )}

        {started && !sound && (
          <button
            type="button"
            onClick={turnSoundOn}
            className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full bg-coral px-3 py-2 text-[13px] font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 motion-reduce:transition-none sm:right-4 sm:top-4 sm:px-5 sm:py-3 sm:text-base"
          >
            <SpeakerOn />
            {film.soundOn}
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
        <p aria-live="polite" className="w-full text-center text-sm text-text-muted sm:w-auto">
          {started && !sound ? `${film.mutedHint} ` : ''}
          {film.title} · {film.length}
        </p>
        {started && sound && (
          <button type="button" onClick={turnSoundOff} className={quietButton}>
            <SpeakerOff />
            {film.soundOff}
          </button>
        )}
        {!started && (
          <button type="button" onClick={turnSoundOn} className={quietButton}>
            <PlayIcon />
            {film.play}
          </button>
        )}
        <button type="button" onClick={openFullScreen} className={quietButton}>
          <ExpandIcon />
          {film.fullScreen}
        </button>
      </div>

      <FilmDialog open={dialog.open} startAt={dialog.startAt} onClose={closeFullScreen} />
    </div>
  )
}
