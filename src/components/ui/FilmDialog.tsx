import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { film } from '@/content'

interface FilmDialogProps {
  open: boolean
  onClose: () => void
  /** Where to pick the film up, in seconds. */
  startAt?: number
}

/**
 * The film in a full-screen player, with sound.
 *
 * It renders through a portal on document.body. Sections on this page are transformed by
 * framer-motion, and a transform traps `position: fixed` children inside its own stacking
 * context, which once put this player underneath the page. On the body, nothing can cover it.
 */
export function FilmDialog({ open, onClose, startAt = 0 }: FilmDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement as HTMLElement | null
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [open, onClose])

  useEffect(() => {
    if (open && videoRef.current && startAt > 0) videoRef.current.currentTime = startAt
  }, [open, startAt])

  if (!open) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={film.title}
      data-testid="film-dialog"
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#141413]/95 p-4 sm:p-10"
      onClick={onClose}
    >
      <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close film"
          className="absolute -top-11 right-0 flex size-9 items-center justify-center rounded-full text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
        <video
          ref={videoRef}
          src={film.src}
          poster={film.poster}
          title={film.title}
          controls
          autoPlay
          playsInline
          className="block aspect-video max-h-[80vh] w-full rounded-lg bg-black"
        />
      </div>
    </div>,
    document.body
  )
}
