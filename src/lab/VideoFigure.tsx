import { useEffect, type ReactNode } from 'react'
import { spokenLength, useVideoToggle } from '@/components/ui/useVideoToggle'
import type { SiteVideo } from '@/content'

/**
 * One of Michael's videos. Closed it is a drawing with a play button, and his face from that same video in the corner,
 * so it's clear that he is the one talking (Michael, 12 Dec 2026). Tap it and the video plays in the same frame.
 * Escape or Close stops it.
 */
export function VideoFigure({ video, testId, cover }: { video: SiteVideo; testId: string; cover: ReactNode }) {
  const { open, toggle, onKeyDown, boxRef, toggleRef, videoRef, playerId, src } = useVideoToggle(video)

  // The play button goes away when the video opens, so hand the focus to Close. Escape then works at once.
  useEffect(() => {
    if (open) toggleRef.current?.focus({ preventScroll: true })
  }, [open, toggleRef])

  return (
    <figure className="ln-figure" data-testid={`${testId}-cue`} onKeyDown={onKeyDown}>
      <div ref={boxRef} id={playerId} className={`ln-figure__frame ${open ? '' : 'ln-cover'}`}>
        {open ? (
          <video
            ref={videoRef}
            data-testid={`${testId}-player`}
            aria-label={video.title}
            src={src}
            poster={video.poster}
            controls
            playsInline
            preload="metadata"
          />
        ) : (
          <>
            <div className="ln-cover__art">{cover}</div>
            <img src={video.face} alt="" width={240} height={240} className="ln-cover__face" data-testid={`${testId}-face`} />
            <button
              ref={toggleRef}
              type="button"
              aria-label={`Play video: ${video.label} (${spokenLength(video.length)})`}
              onClick={toggle}
              className="ln-cover__bar"
            >
              <span className="ln-cover__play">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M6 4v16l14-8z" />
                </svg>
                Play
              </span>
              <span className="ln-cover__length">{video.length}</span>
            </button>
          </>
        )}
      </div>
      <figcaption>
        <span>{video.label}</span>
        {open && (
          <button ref={toggleRef} type="button" aria-label={`Close video: ${video.label}`} onClick={toggle} className="ln-link -my-3 py-3">
            Close ×
          </button>
        )}
      </figcaption>
    </figure>
  )
}
