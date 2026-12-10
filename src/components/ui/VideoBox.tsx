import { useEffect, useId, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { michael } from '@/content'
import type { SiteVideo } from '@/content'
import { useAnalytics, usePrefersReducedMotion } from '@/hooks'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * One of Michael's videos, closed: a small box with his round photo and a play button.
 * Tap it and the same box grows in place into the video, which starts playing. No modal, no new page.
 * Tap the top again, or press Escape, to shrink it back; the video stops.
 * It never plays on its own: sound starts only after the visitor taps.
 * Same pattern as the slides box in the problem section. Reduced motion: it simply opens and closes.
 */
export function VideoBox({ video, className = '' }: { video: SiteVideo | null; className?: string }) {
  const { trackEvent, EVENTS } = useAnalytics()
  const reduceMotion = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const playerId = useId()

  // Once open, bring the box into view and start the video. The tap that opened it counts as the visitor's go-ahead.
  useEffect(() => {
    if (!open) return
    boxRef.current?.scrollIntoView?.({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
    videoRef.current?.play()?.catch(() => {
      // A browser that still refuses shows the video's own play button instead.
    })
  }, [open, reduceMotion])

  if (!video) return null

  const close = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  const layout = reduceMotion ? undefined : { layout: true, transition: { duration: 0.45, ease: EASE } }

  return (
    <motion.div
      ref={boxRef}
      data-testid="video-box"
      {...layout}
      style={{ borderRadius: 12 }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') close()
      }}
      className={`border bg-white text-left ${
        open ? 'mx-auto block w-full max-w-3xl border-border-medium p-3 sm:p-4' : 'inline-block border-border-medium hover:border-coral'
      } transition-colors duration-hover ${className}`.trim()}
    >
      <motion.button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={playerId}
        aria-label={open ? `Close video: ${video.label}` : `Play video: ${video.label}`}
        onClick={() => {
          if (open) return close()
          trackEvent(EVENTS.VIDEO_PLAY, { src: video.src })
          setOpen(true)
        }}
        layout={reduceMotion ? undefined : 'position'}
        className={`group flex w-full items-center gap-4 rounded-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
          open ? 'px-1 pb-3' : 'py-3 pl-3 pr-5'
        }`}
      >
        {!open && (
          <span aria-hidden="true" className="relative h-[64px] w-[64px] shrink-0">
            <img
              src={michael.photo}
              alt=""
              width={64}
              height={64}
              className="h-full w-full rounded-full object-cover ring-2 ring-white shadow-subtle transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
            />
            {/* The play button sits on his photo, bottom right. */}
            <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-coral text-white ring-2 ring-white transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-3.5 w-3.5" fill="currentColor">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold leading-tight text-text-primary md:text-[16px]">{video.label}</span>
          <span className="mt-1 block text-[13px] leading-snug text-text-secondary">
            {open ? 'Tap here or press Esc to close' : `${video.length} · Michael Haase`}
          </span>
        </span>
        {open && (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5 shrink-0 text-coral"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        )}
      </motion.button>

      <div id={playerId}>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.15, ease: EASE }}
          >
            <video
              ref={videoRef}
              data-testid="video-box-player"
              aria-label={video.title}
              src={video.src}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              className="block aspect-video w-full rounded-panel bg-text-primary"
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
