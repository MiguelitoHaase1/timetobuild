import { motion } from 'framer-motion'
import type { SiteVideo } from '@/content'
import { spokenLength, useVideoToggle, VIDEO_EASE } from './useVideoToggle'

/**
 * One of Michael's videos, closed: a single line. A small pill with the play mark and the length,
 * then one sentence saying what happens in the video. No picture of him until it is open (Michael, 11 Dec 2026).
 * Tap the line and the player opens under it; the same button, or Escape, closes it. It never plays on its own.
 * Used in the hero, the problem, the approach and "What you gain". Reduced motion: it simply opens and closes.
 * `bigPlay` swaps the pill for a big round play button without the length. The hero uses it: its line already says 90 seconds.
 * `onRust` turns the line white for the rust band.
 * `testId` prefixes the test ids: `${testId}-cue`, `${testId}-play-mark` and `${testId}-player`.
 */
export function VideoCue({
  video,
  testId,
  bigPlay = false,
  onRust = false,
  className = '',
}: {
  video: SiteVideo | null
  testId: string
  bigPlay?: boolean
  onRust?: boolean
  className?: string
}) {
  const { open, toggle, onKeyDown, reduceMotion, boxRef, toggleRef, videoRef, playerId, src } = useVideoToggle(video)

  if (!video) return null

  const playLabel = bigPlay ? `Play video: ${video.label}` : `Play video: ${video.label} (${spokenLength(video.length)})`
  const iconSize = bigPlay ? 'h-7 w-7 md:h-8 md:w-8' : 'h-3.5 w-3.5'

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
        aria-label={open ? `Close video: ${video.label}` : playLabel}
        onClick={toggle}
        className={`group relative inline-flex max-w-full items-center rounded-button text-left after:absolute after:-inset-2.5 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 ${onRust ? 'focus-visible:ring-white focus-visible:ring-offset-coral' : 'focus-visible:ring-coral focus-visible:ring-offset-white'} ${bigPlay ? 'gap-3.5 md:gap-4' : 'gap-2.5 md:gap-3'}`}
      >
        {/* The pill is the play button and the length in one. Filled, so it reads as a play button at this size. */}
        <span
          aria-hidden="true"
          data-testid={`${testId}-play-mark`}
          className={`flex shrink-0 items-center rounded-full ${bigPlay ? 'h-14 w-14 justify-center md:h-16 md:w-16' : 'h-[26px] gap-1 pl-2 pr-2.5 text-[12px] font-semibold leading-none tabular-nums'} transition-colors duration-hover ${onRust ? 'bg-white text-ember-deep [@media(hover:hover)]:group-hover:bg-coral-tint' : 'bg-coral text-white group-active:bg-ember-deep [@media(hover:hover)]:group-hover:bg-ember-deep'}`}
        >
          {open ? (
            <svg viewBox="0 0 24 24" className={iconSize} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className={`${iconSize} transition-transform duration-hover motion-reduce:transform-none motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-px`}
              fill="currentColor"
            >
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          )}
          {!bigPlay && (open ? 'Close' : video.length)}
        </span>
        <span
          className={`font-medium underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-hover [text-wrap:balance] ${onRust ? 'text-white [@media(hover:hover)]:group-hover:decoration-white' : 'text-text-primary [@media(hover:hover)]:group-hover:decoration-coral'} ${bigPlay ? 'text-[17px] leading-6 md:text-xl' : 'text-[15px] leading-5 md:text-base md:leading-6'}`}
        >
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
