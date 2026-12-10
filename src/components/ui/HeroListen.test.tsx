import { describe, it, expect, vi } from 'vitest'
import { userEvent } from '@testing-library/user-event'
import { render, screen } from '@/test/test-utils'
import { HeroListen } from './HeroListen'
import { heroAudio } from '@/content'

describe('HeroListen', () => {
  it('offers the 30-second listen as a play button, loading nothing until pressed', () => {
    render(<HeroListen audio={heroAudio} />)
    expect(screen.getByRole('button', { name: 'Play: Hear it in 30 seconds' })).toBeInTheDocument()
    const audio = screen.getByTestId('hero-audio')
    expect(audio).toHaveAttribute('src', '/audio/ttb-in-30-seconds.mp3')
    expect(audio).toHaveAttribute('preload', 'none')
  })

  it('plays on press and turns into a pause button', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<HeroListen audio={heroAudio} />)
    await userEvent.click(screen.getByRole('button', { name: /^Play/ }))
    expect(play).toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Pause: Hear it in 30 seconds' })).toHaveAttribute('aria-pressed', 'true')
    play.mockRestore()
  })

  it('renders nothing without audio', () => {
    const { container } = render(<HeroListen audio={null} />)
    expect(container).toBeEmptyDOMElement()
  })
})
