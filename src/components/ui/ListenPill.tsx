import { useEffect, useRef, useState } from 'react'
import { useAnalytics } from '@/hooks'
import type { ListenAudio } from '@/content'

function formatTime(seconds: number) {
  const s = Math.max(0, Math.round(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/**
 * A small play pill for a spoken version of the page: the 30-second one under the hero drawing,
 * the full story in the problem section. Audio only, so it is a listen button, not a video frame.
 * Nothing loads until it is pressed.
 */
export function ListenPill({ audio, className = '' }: { audio: ListenAudio | null; className?: string }) {
  const ref = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [left, setLeft] = useState<number | null>(null)
  const { trackEvent, EVENTS } = useAnalytics()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onTime = () => {
      if (!el.duration) return
      setProgress(el.currentTime / el.duration)
      setLeft(el.duration - el.currentTime)
    }
    const onEnd = () => {
      setPlaying(false)
      setProgress(0)
      setLeft(null)
    }
    el.addEventListener('timeupdate', onTime)
    el.addEventListener('ended', onEnd)
    return () => {
      el.removeEventListener('timeupdate', onTime)
      el.removeEventListener('ended', onEnd)
    }
  }, [])

  if (!audio) return null

  const toggle = () => {
    const el = ref.current
    if (!el) return
    if (playing) {
      el.pause()
      setPlaying(false)
    } else {
      void el.play()?.catch(() => setPlaying(false))
      setPlaying(true)
      trackEvent(EVENTS.LISTEN_PLAY, { src: audio.src })
    }
  }

  return (
    <div className={`flex justify-center ${className}`.trim()}>
      <audio ref={ref} data-testid="listen-audio" src={audio.src} preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? `Pause: ${audio.label}` : `Play: ${audio.label}`}
        className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-border-medium bg-white py-2 pl-2 pr-5 text-[15px] font-medium text-text-primary transition-colors duration-hover hover:border-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
      >
        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coral text-white">
          {playing ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          )}
        </span>
        {audio.label}
        <span className="tabular-nums text-text-muted">{left === null ? audio.length : formatTime(left)}</span>
        {/* How far the listen has got: a thin rust line along the bottom of the pill. */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-coral"
          style={{ transform: `scaleX(${progress})` }}
        />
      </button>
    </div>
  )
}
