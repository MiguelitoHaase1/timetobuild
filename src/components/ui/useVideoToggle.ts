import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import type { SiteVideo } from '@/content'
import { useAnalytics, usePrefersReducedMotion } from '@/hooks'

export const VIDEO_EASE = [0.22, 1, 0.36, 1] as const

/**
 * Open-and-play for one of Michael's videos, shared by every place a still grows into its player.
 * The tap that opens it counts as the visitor's go-ahead, so the video starts then and never on its own.
 * Escape closes only this video, so it can sit inside another box that also closes on Escape.
 */
export function useVideoToggle(video: SiteVideo | null) {
  const { trackEvent, EVENTS } = useAnalytics()
  const reduceMotion = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const playerId = useId()
  const returnFocus = useRef(false)

  // Once open, bring the player into view and start it.
  useEffect(() => {
    if (!open) return
    boxRef.current?.scrollIntoView?.({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
    videoRef.current?.play()?.catch(() => {
      // A browser that still refuses shows the video's own play button instead.
    })
  }, [open, reduceMotion])

  // Focus goes back to the toggle once the closed view is drawn, since the toggle may be a different button by then.
  useEffect(() => {
    if (open || !returnFocus.current) return
    returnFocus.current = false
    toggleRef.current?.focus()
  }, [open])

  const close = () => {
    returnFocus.current = true
    setOpen(false)
  }

  const toggle = () => {
    if (open) return close()
    if (video) trackEvent(EVENTS.VIDEO_PLAY, { src: video.src })
    setOpen(true)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open || event.key !== 'Escape') return
    event.stopPropagation()
    close()
  }

  // Start where the still was taken, past the blank title card, so the picture simply carries on.
  const src = video?.startAt ? `${video.src}#t=${video.startAt}` : video?.src

  return {
    open,
    toggle,
    onKeyDown,
    reduceMotion,
    boxRef,
    toggleRef,
    videoRef,
    playerId,
    frameId: `${playerId}-frame`,
    src,
  }
}
