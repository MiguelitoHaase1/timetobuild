import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@/test/test-utils'
import { VideoBox } from './VideoBox'
import { fullStoryVideo, heroVideo } from '@/content'
import { VIDEO_HOST } from '@/content/hero'

const video = { src: '/videos/x.mp4', poster: '/videos/x.jpg', startAt: 0.5, title: 'A test video', label: 'Watch the test', length: '1:00' }

describe('VideoBox', () => {
  it('starts closed: the video\'s own first picture of Michael with a play button, the label and the length, and no video yet', () => {
    const { container } = render(<VideoBox video={video} />)
    const button = screen.getByRole('button', { name: 'Play video: Watch the test' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    // The same frame the player opens on, so the picture simply grows into the video.
    const still = screen.getByTestId('video-box-still')
    expect(still).toHaveAttribute('src', '/videos/x.jpg')
    expect(container.querySelector('img[src="/michael-haase-pink.jpg"]')).toBeNull()
    expect(screen.getByText('1:00 · Michael Haase')).toBeInTheDocument()
    expect(container.querySelector('video')).toBeNull()
  })

  it('grows in place into the video and starts it on the tap, never by itself', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<VideoBox video={video} />)
    expect(play).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Play video: Watch the test' }))
    const player = screen.getByTestId('video-box-player')
    // It starts where the still was taken, past the blank title card, so nothing jumps.
    expect(player).toHaveAttribute('src', '/videos/x.mp4#t=0.5')
    expect(player).toHaveAttribute('poster', '/videos/x.jpg')
    expect(player).toHaveAttribute('controls')
    expect(player).not.toHaveAttribute('autoplay')
    expect(play).toHaveBeenCalledTimes(1)
    // In the page, not in a dialog.
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByTestId('video-box')).toContainElement(player)
    play.mockRestore()
  })

  it('shrinks back and drops the video on a second tap or Escape', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<VideoBox video={video} />)
    fireEvent.click(screen.getByRole('button', { name: 'Play video: Watch the test' }))
    fireEvent.click(screen.getByRole('button', { name: 'Close video: Watch the test' }))
    expect(screen.queryByTestId('video-box-player')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Play video: Watch the test' }))
    fireEvent.keyDown(screen.getByTestId('video-box'), { key: 'Escape' })
    expect(screen.queryByTestId('video-box-player')).not.toBeInTheDocument()
    play.mockRestore()
  })

  it('closes only itself on Escape, not a box it sits inside', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    const outer = vi.fn()
    render(
      <div onKeyDown={outer}>
        <VideoBox video={video} />
      </div>
    )
    fireEvent.click(screen.getByRole('button', { name: 'Play video: Watch the test' }))
    fireEvent.keyDown(screen.getByTestId('video-box'), { key: 'Escape' })
    expect(screen.queryByTestId('video-box-player')).not.toBeInTheDocument()
    expect(outer).not.toHaveBeenCalled()
    play.mockRestore()
  })

  it('renders nothing without a video', () => {
    render(<VideoBox video={null} />)
    expect(screen.queryByTestId('video-box')).not.toBeInTheDocument()
  })

  it('points the two site videos at the files Michael recorded', () => {
    // Both open on a blank title card; Michael appears at 0.43s. The poster is the frame at 0.5s.
    expect(heroVideo).toMatchObject({ src: `${VIDEO_HOST}/ttb-intro-short.mp4`, poster: '/videos/ttb-intro-short-poster.jpg', startAt: 0.5, length: '1:29' })
    expect(fullStoryVideo).toMatchObject({ src: `${VIDEO_HOST}/ttb-the-problem.mp4`, poster: '/videos/ttb-the-problem-poster.jpg', startAt: 0.4, length: '2:14' })
  })
})
