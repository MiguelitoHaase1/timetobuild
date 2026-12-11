import { motion } from 'framer-motion'
import type { SiteVideo } from '@/content'
import { spokenLength, useVideoToggle, VIDEO_EASE } from './useVideoToggle'

/**
 * One of Michael's videos, closed: a single line. A small pill with the play mark and the length,
 * then one sentence saying what happens in the video. No picture of him until it is open (Michael, 11 Dec 2026).
 * Tap the line and the player opens under it; the same button, or Escape, closes it. It never plays on its own.
 * Used in the hero, the problem section and "What you gain". Reduced motion: it simply opens and closes.
 * `testId` prefixes the test ids: `${testId}-cue` and `${testId}-player`.
 */
export function VideoCue({ video, testId, className = '' }: { video: SiteVideo | null; testId: string; className?: string }) {
  const { open, toggle, onKeyDown, reduceMotion, boxRef, toggleRef, videoRef, playerId, src } = useVideoToggle(video)

  if (!video) return null

  return (
    <div
      ref={boxRef}
      data-testid={`${testId}-cue`}
      onKeyDown={onKeyDown}
      className={`mx-auto flex w-full max-w-3xl flex-col items-center ${className}`.trim()}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={playerId}
        aria-label={open ? `Close video: ${video.label}` : `Play video: ${video.label} (${spokenLength(video.length)})`}
        onClick={toggle}
        className="group relative inline-flex max-w-full items-center gap-2.5 rounded-button text-left after:absolute after:-inset-2.5 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 focus-visible:ring-offset-white md:gap-3"
      >
        {/* The pill is the play button and the length in one. Filled, so it reads as a play button at this size. */}
        <span
          aria-hidden="true"
          className="flex h-[26px] shrink-0 items-center gap-1 rounded-full pl-2 pr-2.5 text-[12px] font-semibold leading-none tabular-nums text-white bg-coral transition-colors duration-hover group-active:bg-ember-deep [@media(hover:hover)]:group-hover:bg-ember-deep"
        >
          {open ? (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 transition-transform duration-hover motion-reduce:transform-none motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-px"
              fill="currentColor"
            >
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          )}
          {open ? 'Close' : video.length}
        </span>
        <span className="text-[15px] font-medium leading-5 text-text-primary underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-hover [text-wrap:balance] md:text-base md:leading-6 [@media(hover:hover)]:group-hover:decoration-coral">
          {video.label}
        </span>
      </button>

      {/* Always in the page, so aria-controls has something to point at. Empty until the tap. */}
      <div id={playerId} className="w-full">
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: VIDEO_EASE }}
            style={{ borderRadius: 16, transformOrigin: '50% 0%' }}
            className="mt-3 aspect-video overflow-hidden bg-text-primary shadow-subtle md:mt-4"
          >
            <video
              ref={videoRef}
              data-testid={`${testId}-player`}
              aria-label={video.title}
              src={src}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}
      </div>
    </div>
  )
}
