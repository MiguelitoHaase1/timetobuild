import { describe, it, expect, vi } from 'vitest'
import { userEvent } from '@testing-library/user-event'
import { render, screen } from '@/test/test-utils'
import { ListenPill } from './ListenPill'
import { fullStoryAudio, heroAudio } from '@/content'

describe('ListenPill', () => {
  it('offers the 30-second listen as a play button, loading nothing until pressed', () => {
    render(<ListenPill audio={heroAudio} />)
    expect(screen.getByRole('button', { name: 'Play: Hear it in 30 seconds' })).toBeInTheDocument()
    const audio = screen.getByTestId('listen-audio')
    expect(audio).toHaveAttribute('src', '/audio/ttb-in-30-seconds.mp3')
    expect(audio).toHaveAttribute('preload', 'none')
    // Never plays on its own: sound starts only when the visitor presses play.
    expect(audio).not.toHaveAttribute('autoplay')
  })

  it('plays on press and turns into a pause button', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<ListenPill audio={heroAudio} />)
    await userEvent.click(screen.getByRole('button', { name: /^Play/ }))
    expect(play).toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Pause: Hear it in 30 seconds' })).toHaveAttribute('aria-pressed', 'true')
    play.mockRestore()
  })

  it('renders nothing without audio', () => {
    const { container } = render(<ListenPill audio={null} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('has a full-story version too, 1:38 long', () => {
    render(<ListenPill audio={fullStoryAudio} />)
    expect(screen.getByRole('button', { name: 'Play: Hear the whole story' })).toHaveTextContent('1:38')
    expect(screen.getByTestId('listen-audio')).toHaveAttribute('src', '/audio/ttb-full-story.mp3')
  })
})
