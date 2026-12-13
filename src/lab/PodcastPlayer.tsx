import { forwardRef, type CSSProperties } from 'react'
import { spokenLength } from '@/components/ui/useVideoToggle'
import { podcast } from '@/content'
import { clock, type PodcastPlayer } from './usePodcast'

/** The parts of the podcast player. The box on phones (Podcast.tsx) and the page at /listen are both put together from these. */
interface PartProps {
  player: PodcastPlayer
}

export const PlayIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6 4v16l14-8z" /></svg>
)
const PauseIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
)

export const PlayButton = forwardRef<HTMLButtonElement, PartProps & { onPress: () => void }>(function PlayButton({ player, onPress }, ref) {
  const { playing, started, play, pause } = player
  const name = playing ? podcast.pause : started ? podcast.play : `${podcast.listen}: ${podcast.title} (${spokenLength(podcast.length)})`
  const press = () => {
    onPress()
    if (playing) pause()
    else play()
  }
  return (
    <button ref={ref} type="button" onClick={press} aria-label={name} data-testid="podcast-toggle" className="ln-listen__play">
      {playing ? <PauseIcon /> : <PlayIcon />}
    </button>
  )
})

export function SkipButtons({ player }: PartProps) {
  return (
    <>
      <button type="button" onClick={() => player.skip(-podcast.skip)} aria-label={podcast.back} className="ln-listen__skip">−{podcast.skip}</button>
      <button type="button" onClick={() => player.skip(podcast.skip)} aria-label={podcast.forward} className="ln-listen__skip">+{podcast.skip}</button>
    </>
  )
}

/** What it does is in useSavePodcast.ts. */
export function SaveButton({ onSave }: { onSave: () => void }) {
  return (
    <button type="button" onClick={onSave} aria-label={podcast.saveName} data-testid="podcast-save" className="ln-listen__skip ln-listen__save">{podcast.save}</button>
  )
}

export function SeekBar({ player }: PartProps) {
  const { time, duration, seek } = player
  const length = clock(duration)
  return (
    <div className="ln-listen__seek">
      <span data-testid="podcast-time">{clock(time)}</span>
      <input
        type="range"
        min={0}
        max={Math.round(duration)}
        step={1}
        value={Math.round(time)}
        onChange={(event) => seek(Number(event.target.value))}
        aria-label={podcast.position}
        aria-valuetext={`${spokenLength(clock(time)) || '0 seconds'} of ${spokenLength(length)}`}
        style={{ '--played': `${duration ? Math.min(100, (time / duration) * 100) : 0}%` } as CSSProperties}
      />
      <span>{length}</span>
    </div>
  )
}

/** One line under the seek bar. What Save just said comes first: it answers the last thing the listener did. A press on play takes it away. */
export function Note({ player, saved, quiet = podcast.locked }: PartProps & { saved: string; quiet?: string }) {
  const { loading } = player
  const failed = player.failed && !saved
  return (
    <p className={`ln-listen__note ${failed ? 'text-red' : ''}`} role="status" data-testid="podcast-note">
      {saved || (failed ? podcast.failed : loading ? podcast.loading : quiet)}
    </p>
  )
}
