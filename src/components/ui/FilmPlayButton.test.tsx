import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, fireEvent } from '@/test/test-utils'
import { FilmPlayButton } from './FilmPlayButton'

describe('FilmPlayButton', () => {
  it('stays out of reach until the opening clip has ended', () => {
    render(<FilmPlayButton visible={false} />)
    const button = screen.getByText(/Watch the film/).closest('button') as HTMLButtonElement
    expect(button).toHaveAttribute('aria-hidden', 'true')
    expect(button).toHaveAttribute('tabindex', '-1')
    expect(button.className).toContain('opacity-0')
  })

  it('shows once visible and opens the film in a dialog', async () => {
    render(<FilmPlayButton visible={true} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Watch the film/ }))

    const dialog = screen.getByRole('dialog', { name: 'AI at work has one problem' })
    const video = dialog.querySelector('video') as HTMLVideoElement
    expect(video).toHaveAttribute('src', '/videos/ai-at-work-one-problem.mp4')
    expect(video).toHaveAttribute('poster', '/videos/ai-at-work-one-problem-poster.jpg')
  })

  it('closes on Escape and on the close button', async () => {
    render(<FilmPlayButton visible={true} />)
    await userEvent.click(screen.getByRole('button', { name: /Watch the film/ }))
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Watch the film/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Close film' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
