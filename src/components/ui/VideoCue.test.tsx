import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest'
import { fireEvent, render, screen, within } from '@/test/test-utils'
import { VideoCue } from './VideoCue'
import { spokenLength } from './useVideoToggle'
import { approachVideo, heroVideo, outcomesVideo, problemVideo } from '@/content'
import { VIDEO_HOST } from '@/content/hero'

const video = { src: '/videos/x.mp4', poster: '/videos/x.jpg', startAt: 0.5, title: 'A test video', label: 'What happens in the test', length: '1:05' }
const PLAY = 'Play video: What happens in the test (1 minute 5 seconds)'
const CLOSE = 'Close video: What happens in the test'

describe('VideoCue', () => {
  let play: MockInstance

  beforeEach(() => {
    play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
  })
  afterEach(() => play.mockRestore())

  // Michael, 11 Dec 2026: no thumbnail of him, just a play button and what happens in the video.
  it('starts closed as one line: the length, what happens in the video, and no picture at all', () => {
    render(<VideoCue video={video} testId="test" />)
    const cue = screen.getByTestId('test-cue')
    const button = within(cue).getByRole('button', { name: PLAY })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(within(button).getByText('1:05')).toBeInTheDocument()
    expect(within(button).getByText('What happens in the test')).toBeInTheDocument()
    expect(cue.querySelector('img, video')).toBeNull()
  })

  it('opens the player under the line and starts it on the tap, never by itself', () => {
    render(<VideoCue video={video} testId="test" />)
    expect(play).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: PLAY }))
    const player = screen.getByTestId('test-player')
    expect(player).toHaveAttribute('src', '/videos/x.mp4#t=0.5')
    expect(player).toHaveAttribute('poster', '/videos/x.jpg')
    expect(player).toHaveAttribute('controls')
    expect(player).not.toHaveAttribute('autoplay')
    expect(play).toHaveBeenCalledTimes(1)
    // In the page, not in a dialog, and the line stays above it as the way to close.
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    const close = screen.getByRole('button', { name: CLOSE })
    expect(close).toHaveAttribute('aria-expanded', 'true')
    expect(close.compareDocumentPosition(player) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('drops the video on a second tap or Escape, and keeps focus on the line', () => {
    render(<VideoCue video={video} testId="test" />)
    fireEvent.click(screen.getByRole('button', { name: PLAY }))
    fireEvent.click(screen.getByRole('button', { name: CLOSE }))
    expect(screen.queryByTestId('test-player')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: PLAY }))
    fireEvent.keyDown(screen.getByTestId('test-cue'), { key: 'Escape' })
    expect(screen.queryByTestId('test-player')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: PLAY })).toHaveFocus()
  })

  it('closes only itself on Escape, not a box it sits inside', () => {
    const outer = vi.fn()
    render(
      <div onKeyDown={outer}>
        <VideoCue video={video} testId="test" />
      </div>
    )
    fireEvent.click(screen.getByRole('button', { name: PLAY }))
    fireEvent.keyDown(screen.getByTestId('test-cue'), { key: 'Escape' })
    expect(screen.queryByTestId('test-player')).not.toBeInTheDocument()
    expect(outer).not.toHaveBeenCalled()
  })

  // Michael, 12 Dec 2026: a big play button in the hero, without the seconds, because the line already says them.
  it('can show a big round play button without the length', () => {
    render(<VideoCue video={video} testId="test" bigPlay />)
    const button = screen.getByRole('button', { name: 'Play video: What happens in the test' })
    expect(within(button).queryByText('1:05')).not.toBeInTheDocument()
    expect(within(button).getByTestId('test-play-mark')).toHaveClass('h-14', 'w-14', 'rounded-full')
    fireEvent.click(button)
    expect(screen.getByTestId('test-player')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: CLOSE })).toHaveAttribute('aria-expanded', 'true')
  })

  it('renders nothing without a video', () => {
    render(<VideoCue video={null} testId="test" />)
    expect(screen.queryByTestId('test-cue')).not.toBeInTheDocument()
  })

  it('reads the length out in words', () => {
    expect(spokenLength('1:29')).toBe('1 minute 29 seconds')
    expect(spokenLength('2:00')).toBe('2 minutes')
    expect(spokenLength('0:01')).toBe('1 second')
    expect(spokenLength('1 min')).toBe('1 min')
  })

  it('keeps every one-liner short enough for one line on a phone', () => {
    for (const { label } of [heroVideo!, problemVideo, approachVideo, outcomesVideo]) expect(label.length, label).toBeLessThan(35)
  })

  it('points the four site videos at the files Michael recorded', () => {
    // The hero video opens on a blank title card; Michael appears at 0.43s.
    expect(heroVideo).toMatchObject({ src: `${VIDEO_HOST}/ttb-intro-short.mp4`, poster: '/videos/ttb-intro-short-poster.jpg', startAt: 0.5, length: '1:29' })
    expect(problemVideo).toMatchObject({ src: `${VIDEO_HOST}/ttb-speed-liability.mp4`, poster: '/videos/ttb-speed-liability-poster.jpg', label: 'How speed becomes a liability', length: '1:29' })
    expect(approachVideo).toMatchObject({ src: `${VIDEO_HOST}/ttb-five-companies.mp4`, poster: '/videos/ttb-five-companies-poster.jpg', label: 'What I learned from 100 companies', length: '1:01' })
    expect(problemVideo.startAt).toBeUndefined()
    expect(approachVideo.startAt).toBeUndefined()
    // The outcomes video skips its first line, which only made sense when it came before the approach.
    expect(outcomesVideo).toMatchObject({ src: `${VIDEO_HOST}/ttb-the-outcomes.mp4`, poster: '/videos/ttb-the-outcomes-poster.jpg', startAt: 9.5, length: '1:50' })
  })
})
