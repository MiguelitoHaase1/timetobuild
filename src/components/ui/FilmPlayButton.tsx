import { useEffect, useRef, useState } from 'react'
import { useAnalytics } from '@/hooks'

const FILM = {
  src: '/videos/ai-at-work-one-problem.mp4',
  poster: '/videos/ai-at-work-one-problem-poster.jpg',
  title: 'AI at work has one problem',
  length: '1 min',
}

interface FilmPlayButtonProps {
  /** Fades the button in. Stays in the layout while hidden so the headline doesn't jump. */
  visible: boolean
}

/**
 * A small play button under the opening headline. It appears once the Superman clip has ended
 * and opens Michael's one-minute film in a plain full-screen player.
 */
export function FilmPlayButton({ visible }: FilmPlayButtonProps) {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const { trackEvent, EVENTS } = useAnalytics()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const openFilm = () => {
    trackEvent(EVENTS.FILM_OPEN, { location: 'opening' })
    setOpen(true)
  }

  const closeFilm = () => {
    trackEvent(EVENTS.FILM_CLOSE, { location: 'opening' })
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={openFilm}
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={`group mx-auto mt-10 inline-flex items-center gap-3 rounded-full border border-white/40 bg-black/25 py-2 pl-2 pr-5 text-sm font-medium text-white backdrop-blur-sm transition-all duration-700 hover:border-white/70 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none ${
          visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-white text-[#141413] transition-transform duration-300 group-hover:scale-105">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="ml-0.5 size-3.5" fill="currentColor">
            <path d="M4 2.5v11l9-5.5z" />
          </svg>
        </span>
        <span>
          Watch the film <span className="text-white/60">· {FILM.length}</span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={FILM.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#141413]/90 p-4 sm:p-10"
          onClick={closeFilm}
        >
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeRef}
              type="button"
              onClick={closeFilm}
              aria-label="Close film"
              className="absolute -top-11 right-0 flex size-9 items-center justify-center rounded-full text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
            <video
              src={FILM.src}
              poster={FILM.poster}
              title={FILM.title}
              controls
              autoPlay
              playsInline
              preload="none"
              className="block aspect-video w-full rounded-lg bg-black"
            />
          </div>
        </div>
      )}
    </>
  )
}
