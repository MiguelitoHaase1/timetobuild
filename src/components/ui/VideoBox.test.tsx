import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@/test/test-utils'
import { VideoBox } from './VideoBox'
import { fullStoryVideo, heroVideo } from '@/content'

const video = { src: '/videos/x.mp4', poster: '/videos/x.jpg', title: 'A test video', label: 'Watch the test', length: '1:00' }

describe('VideoBox', () => {
  it('starts closed: his photo with a play button, the label and the length, and no video yet', () => {
    const { container } = render(<VideoBox video={video} />)
    const button = screen.getByRole('button', { name: 'Play video: Watch the test' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(container.querySelector('img')).toHaveAttribute('src', '/michael-haase-pink.jpg')
    expect(screen.getByText('1:00 · Michael Haase')).toBeInTheDocument()
    expect(container.querySelector('video')).toBeNull()
  })

  it('grows in place into the video and starts it on the tap, never by itself', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<VideoBox video={video} />)
    expect(play).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Play video: Watch the test' }))
    const player = screen.getByTestId('video-box-player')
    expect(player).toHaveAttribute('src', '/videos/x.mp4')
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

  it('renders nothing without a video', () => {
    render(<VideoBox video={null} />)
    expect(screen.queryByTestId('video-box')).not.toBeInTheDocument()
  })

  it('points the two site videos at the files Michael recorded', () => {
    expect(heroVideo).toMatchObject({ src: '/videos/ttb-intro-short.mp4', length: '1:29' })
    expect(fullStoryVideo).toMatchObject({ src: '/videos/ttb-intro-long.mp4', length: '4:06' })
  })
})
