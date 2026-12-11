import { motion } from 'framer-motion'
import type { SiteVideo } from '@/content'
import { useVideoToggle, VIDEO_EASE } from './useVideoToggle'

const GROW = { duration: 0.45, ease: VIDEO_EASE }

/**
 * A paragraph, with Michael saying it beside it: a portrait still of him sits to its left.
 * Tap the picture and it grows into the player; the paragraph moves under it.
 * The close button above the player, or Escape, shrinks it back. It never plays on its own.
 * Used in the hero and the problem section. Reduced motion: it simply opens and closes.
 * `testId` prefixes the test ids: `${testId}-line`, `-still` and `-player`.
 */
export function VideoLine({ video, text, testId }: { video: SiteVideo | null; text: string; testId: string }) {
  const { open, toggle, onKeyDown, reduceMotion, boxRef, toggleRef, videoRef, playerId, frameId, src } = useVideoToggle(video)
  const shared = reduceMotion ? {} : { layoutId: frameId, transition: GROW }
  const moves = reduceMotion ? {} : { layout: true, transition: GROW }

  if (!video) {
    return <p className="mx-auto max-w-2xl text-xl leading-relaxed text-text-secondary md:text-[22px]">{text}</p>
  }

  return (
    <div
      ref={boxRef}
      data-testid={`${testId}-line`}
      onKeyDown={onKeyDown}
      className={`mx-auto flex ${open ? 'max-w-3xl flex-col items-center gap-6' : 'max-w-2xl items-center gap-4 md:gap-6'}`}
    >
      {open ? (
        <div id={playerId} className="w-full text-left">
          <button
            ref={toggleRef}
            type="button"
            aria-expanded="true"
            aria-controls={playerId}
            aria-label={`Close video: ${video.label}`}
            onClick={toggle}
            className="mb-3 flex w-full items-center justify-between gap-4 rounded-card px-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            <span>
              <span className="block text-[15px] font-semibold leading-tight text-text-primary md:text-[16px]">{video.label}</span>
              <span className="mt-1 block text-[13px] leading-snug text-text-secondary">Tap here or press Esc to close</span>
            </span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-coral" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <motion.div {...shared} style={{ borderRadius: 16 }} className="aspect-video overflow-hidden bg-text-primary shadow-subtle">
            {/* `layout` keeps the picture undistorted while its frame grows from portrait to wide. */}
            <motion.video
              {...moves}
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
        </div>
      ) : (
        <button
          ref={toggleRef}
          type="button"
          aria-expanded="false"
          aria-controls={playerId}
          aria-label={`Play video: ${video.label}`}
          onClick={toggle}
          className="group relative w-[84px] shrink-0 rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-4 md:w-[112px]"
        >
          {/* Michael, cropped to a portrait so he stands as tall as the words beside him. */}
          <motion.div {...shared} style={{ borderRadius: 12 }} className="aspect-[4/5] overflow-hidden shadow-subtle ring-1 ring-black/5">
            <motion.img
              {...moves}
              data-testid={`${testId}-still`}
              src={video.still ?? video.poster}
              alt=""
              width={112}
              height={140}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
            />
          </motion.div>
          <span className="absolute bottom-1.5 left-1.5 rounded bg-black/60 px-1 py-0.5 text-[10px] font-semibold leading-none text-white">
            {video.length}
          </span>
          <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-coral text-white ring-2 ring-white transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
        </button>
      )}
      <motion.p
        {...moves}
        className={`text-[17px] leading-relaxed text-text-secondary md:text-[22px] ${open ? 'max-w-2xl text-center' : 'text-left'}`}
      >
        {text}
      </motion.p>
    </div>
  )
}
