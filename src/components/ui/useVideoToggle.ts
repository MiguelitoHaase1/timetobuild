import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import type { SiteVideo } from '@/content'
import { useAnalytics, usePrefersReducedMotion } from '@/hooks'

export const VIDEO_EASE = [0.22, 1, 0.36, 1] as const

const count = (n: number, unit: string) => (n ? `${n} ${unit}${n === 1 ? '' : 's'}` : '')

/** "1:29" becomes "1 minute 29 seconds", for screen readers. Anything else is passed through. */
export function spokenLength(length: string) {
  const match = /^(\d+):(\d{2})$/.exec(length)
  if (!match) return length
  return [count(Number(match[1]), 'minute'), count(Number(match[2]), 'second')].filter(Boolean).join(' ')
}

/**
 * Open-and-play for one of Michael's videos, used by VideoFigure.
 * The tap that opens it counts as the visitor's go-ahead, so the video starts then and never on its own.
 * Escape closes only this video, and nothing around it.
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

  // Focus goes back to the toggle once the player is gone, also when Escape was pressed inside the player.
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

  // Start where the video should: past a blank title card, or past an opening line that doesn't fit here.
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
    src,
  }
}
