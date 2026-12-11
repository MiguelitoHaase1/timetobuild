import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, fireEvent, within, mockReducedMotion } from '@/test/test-utils'
import { OpeningFilm } from './OpeningFilm'
import { VIDEO_HOST } from '@/content/hero'

const film = () => screen.getByTestId('opening-film') as HTMLVideoElement

describe('OpeningFilm', () => {
  let restoreMotion: (() => void) | undefined

  let spies: { mockRestore: () => void }[] = []

  beforeEach(() => {
    spies = [
      vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined),
      vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {}),
    ]
  })

  afterEach(() => {
    restoreMotion?.()
    restoreMotion = undefined
    // Not vi.restoreAllMocks(): that would also wipe the matchMedia mock from the test setup.
    spies.forEach((spy) => spy.mockRestore())
  })

  it('starts on its own: muted, inline, looping, with a poster', () => {
    render(<OpeningFilm />)
    const video = film()
    expect(video).toHaveAttribute('autoplay')
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveAttribute('loop')
    expect(video).toHaveAttribute('poster', '/videos/ai-at-work-one-problem-poster.jpg')
    expect(video.muted).toBe(true)
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled()
  })

  it('turns the sound on with one click and starts from the top', async () => {
    render(<OpeningFilm />)
    const video = film()
    video.currentTime = 20

    await userEvent.click(screen.getByRole('button', { name: 'Sound on' }))

    expect(video.muted).toBe(false)
    expect(video.currentTime).toBe(0)
    expect(video).toHaveAttribute('controls')
    expect(video).not.toHaveAttribute('loop')
    expect(screen.queryByRole('button', { name: 'Sound on' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Sound off' }))
    expect(video.muted).toBe(true)
    expect(screen.getByRole('button', { name: 'Sound on' })).toBeInTheDocument()
  })

  it('follows the mute button in the browser controls', async () => {
    render(<OpeningFilm />)
    await userEvent.click(screen.getByRole('button', { name: 'Sound on' }))
    const video = film()
    video.muted = true
    fireEvent.volumeChange(video)
    expect(screen.getByRole('button', { name: 'Sound on' })).toBeInTheDocument()
  })

  it('waits as a poster with a play button when the visitor prefers reduced motion', async () => {
    restoreMotion = mockReducedMotion(true)
    render(<OpeningFilm />)
    const video = film()
    expect(video).not.toHaveAttribute('autoplay')
    expect(video).toHaveAttribute('preload', 'none')
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled()
    expect(screen.queryByRole('button', { name: 'Sound on' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Play the film' }))
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1)
    expect(video.muted).toBe(false)
    expect(video).toHaveAttribute('controls')
  })

  it('opens the full-screen player on document.body, outside every page section', async () => {
    // Regression: the player used to render inside a transformed, sticky section. The transform
    // trapped its `position: fixed` in that section's stacking context, so the page covered it.
    const { container } = render(
      <div data-testid="transformed-section" style={{ transform: 'translateY(10px)', position: 'relative', zIndex: 10 }}>
        <OpeningFilm />
      </div>
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Watch full screen' }))

    const dialog = screen.getByRole('dialog', { name: 'AI at work has one problem' })
    expect(dialog.parentElement).toBe(document.body)
    expect(container.contains(dialog)).toBe(false)
    expect(screen.getByTestId('transformed-section').contains(dialog)).toBe(false)
    // Above the fixed site header (z-30) and the other modals (z-50).
    expect(dialog.className).toContain('fixed')
    expect(dialog.className).toContain('z-[1000]')

    const player = within(dialog).getByTitle('AI at work has one problem')
    expect(player).toHaveAttribute('src', `${VIDEO_HOST}/ai-at-work-one-problem.mp4`)
    expect(player).toHaveAttribute('controls')
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled()
  })

  it('closes the full-screen player on Escape, on the close button and on the backdrop', async () => {
    render(<OpeningFilm />)
    const open = () => userEvent.click(screen.getByRole('button', { name: 'Watch full screen' }))

    await open()
    expect(document.body.style.overflow).toBe('hidden')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')

    await open()
    await userEvent.click(screen.getByRole('button', { name: 'Close film' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await open()
    await userEvent.click(screen.getByRole('dialog'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
