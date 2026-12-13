import { useEffect, useRef, useState, type SyntheticEvent } from 'react'
import { podcast } from '@/content'
import { useAnalytics } from '@/hooks'

/** Seconds as m:ss, the way the videos show their length. */
export function clock(seconds: number) {
  const whole = Math.max(0, Math.floor(seconds))
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

/** The phone's lock screen and the keyboard's media keys. Older browsers have none of it, so every call is guarded. */
const session = () => (typeof navigator !== 'undefined' && 'mediaSession' in navigator ? navigator.mediaSession : null)

/** The lock screen buttons the podcast answers. */
const ACTIONS = ['play', 'pause', 'seekbackward', 'seekforward', 'seekto'] as const

/** Tells the lock screen how far in we are, so its own bar moves. */
function reportPosition(audio: HTMLAudioElement) {
  const media = session()
  if (!media?.metadata || typeof media.setPositionState !== 'function') return
  const { duration } = audio
  if (!Number.isFinite(duration) || duration <= 0) return
  try {
    media.setPositionState({ duration, playbackRate: audio.playbackRate || 1, position: Math.min(Math.max(0, audio.currentTime), duration) })
  } catch {
    // A browser that dislikes the numbers keeps its own bar.
  }
}

/**
 * The podcast behind lab/Podcast.tsx: one plain <audio> element and the Media Session API.
 * Plain on purpose. An iPhone stops Web Audio when it locks, and keeps an <audio> element playing.
 * Nothing is asked of the network until the first press on play: the element has no address before that.
 * What the buttons show follows the element's own events, so a pause from the lock screen shows on the page too.
 */
export function usePodcast() {
  const { trackEvent, EVENTS } = useAnalytics()
  const audioRef = useRef<HTMLAudioElement>(null)
  /** The last second that played: a browser forgets it when the file fails, or when the x unloads it. */
  const reached = useRef(0)
  /** The first play is counted once, also when the box was closed and opened in between. */
  const counted = useRef(false)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState<number>(podcast.seconds)

  const length = (audio: HTMLAudioElement) => (Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : podcast.seconds)

  const seek = (to: number) => {
    const audio = audioRef.current
    if (!audio) return
    const next = Math.min(Math.max(0, to), length(audio))
    audio.currentTime = next
    reached.current = next
    setTime(next)
    reportPosition(audio)
  }

  const skip = (by: number) => {
    const audio = audioRef.current
    if (audio) seek((audio.getAttribute('src') ? audio.currentTime : reached.current) + by)
  }

  const pause = () => audioRef.current?.pause()

  /**
   * The box was closed: the sound stops and the file is unloaded. Pausing is not enough. Safari keeps a paused element on the
   * lock screen, and a press there or on a headset would start the sound with no control on the page.
   */
  const stop = () => {
    const audio = audioRef.current
    if (!audio?.getAttribute('src')) return
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
    withdraw()
    setPlaying(false)
    setLoading(false)
    setFailed(false)
  }

  const play = () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.getAttribute('src')) {
      audio.src = podcast.src
      if (reached.current > 0) audio.currentTime = reached.current
      if (!counted.current) trackEvent(EVENTS.PODCAST_PLAY, { src: podcast.src })
      counted.current = true
    } else if (audio.error) {
      // It failed last time. Ask for the file again, and carry on from where the listener was.
      audio.load()
      if (reached.current > 0) audio.currentTime = reached.current
    }
    announce(audio)
    // One sound at a time: a video that is playing stops.
    document.querySelectorAll<HTMLMediaElement>('video, audio').forEach((other) => {
      if (other !== audio) other.pause()
    })
    setStarted(true)
    setFailed(false)
    setLoading(true)
    // Already playing (a headset that says "play" when it connects) fires no event, so the promise clears the loading line.
    audio.play()?.then(() => setLoading(false), (error: unknown) => {
      // AbortError is a pause that came before the sound did. Anything else means the file didn't come.
      setLoading(false)
      if ((error as { name?: string } | null)?.name !== 'AbortError') setFailed(true)
    })
  }

  /** Puts the title and the buttons on the lock screen. Each button is set on its own: a browser may know only some. */
  function announce(audio: HTMLAudioElement) {
    const media = session()
    if (!media) return
    if (typeof MediaMetadata !== 'undefined') {
      media.metadata = new MediaMetadata({
        title: podcast.title,
        artist: podcast.artist,
        artwork: [{ src: podcast.artwork, sizes: '512x512', type: 'image/png' }],
      })
    }
    const handlers: Record<(typeof ACTIONS)[number], MediaSessionActionHandler> = {
      play: () => play(),
      pause: () => audio.pause(),
      seekbackward: (details) => skip(-(details.seekOffset || podcast.skip)),
      seekforward: (details) => skip(details.seekOffset || podcast.skip),
      seekto: (details) => { if (typeof details.seekTime === 'number') seek(details.seekTime) },
    }
    for (const action of ACTIONS) {
      try {
        media.setActionHandler(action, handlers[action])
      } catch {
        // This browser doesn't know the button. The others still work.
      }
    }
  }

  /** Hands the lock screen and the headset buttons back, so they work the video that just started. */
  function withdraw() {
    const media = session()
    if (!media) return
    media.metadata = null
    media.playbackState = 'none'
    for (const action of ACTIONS) {
      try {
        media.setActionHandler(action, null)
      } catch {
        // This browser never had the button.
      }
    }
  }

  const setPlaybackState = (state: MediaSessionPlaybackState) => {
    const media = session()
    // No title means the lock screen belongs to a video now. The podcast's own pause arrives after that.
    if (media?.metadata) media.playbackState = state
  }

  // One sound at a time, the other way round: a video that starts pauses the podcast. Media events don't bubble, so listen on the way down.
  useEffect(() => {
    const onPlay = (event: Event) => {
      const audio = audioRef.current
      if (!audio?.getAttribute('src') || event.target === audio || !(event.target instanceof HTMLMediaElement)) return
      audio.pause()
      withdraw()
    }
    document.addEventListener('play', onPlay, true)
    return () => document.removeEventListener('play', onPlay, true)
  }, [])

  type AudioEvent = SyntheticEvent<HTMLAudioElement>

  /** Goes on the <audio> element. */
  const audioProps = {
    ref: audioRef,
    preload: 'none' as const,
    onPlay: (event: AudioEvent) => {
      // Started from outside after the x: there is no file, and nothing on the page to stop it with.
      if (!event.currentTarget.getAttribute('src')) return event.currentTarget.pause()
      setPlaying(true)
      setPlaybackState('playing')
    },
    onPlaying: (event: AudioEvent) => { setLoading(false); setFailed(false); reportPosition(event.currentTarget) },
    onWaiting: () => setLoading(true),
    onPause: (event: AudioEvent) => { setPlaying(false); setLoading(false); setPlaybackState('paused'); reportPosition(event.currentTarget) },
    onTimeUpdate: (event: AudioEvent) => {
      if (!event.currentTarget.getAttribute('src')) return // unloaded by the x: the place is kept
      const now = event.currentTarget.currentTime
      if (now > 0) reached.current = now
      setTime(now)
    },
    onSeeked: (event: AudioEvent) => reportPosition(event.currentTarget),
    onDurationChange: (event: AudioEvent) => { setDuration(length(event.currentTarget)); reportPosition(event.currentTarget) },
    onEnded: () => { reached.current = 0; setPlaying(false); trackEvent(EVENTS.PODCAST_FINISHED, { src: podcast.src }) },
    onError: () => { setPlaying(false); setLoading(false); setFailed(true); setPlaybackState('paused') },
  }

  return { audioProps, started, playing, loading, failed, time, duration, play, pause, stop, seek, skip }
}

export type PodcastPlayer = ReturnType<typeof usePodcast>
