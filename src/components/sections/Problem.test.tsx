import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { follows, render, renderOpen, screen, within } from '@/test/test-utils'
import { Problem } from './Problem'
import { VIDEO_HOST, problemVideo } from '@/content/hero'

describe('Problem', () => {
  it('is a section of its own, on white after the navy of Why now', () => {
    const { container } = render(<Problem />)
    const section = screen.getByTestId('problem-section')
    expect(section.tagName).toBe('SECTION')
    expect(section).toHaveAttribute('id', 'problem')
    expect(section).toHaveClass('bg-cream', 'text-text-primary', 'sheet')
    expect(container.querySelectorAll('section')).toHaveLength(1)
  })

  it('is headed "Your software factory builds whatever it\'s fed.", ending on a rust mark', () => {
    render(<Problem />)
    const heading = screen.getByRole('heading', { level: 2, name: "Your software factory builds whatever it's fed." })
    const punch = within(heading).getByTestId('problem-punch')
    expect(punch).toHaveTextContent(/^whatever it's fed\.$/)
    expect(punch).toHaveClass('rust-mark')
    expect(screen.queryByText('The problem')).not.toBeInTheDocument()
  })

  it('says what the problem costs while it is closed, with the picture still folded away', () => {
    render(<Problem />)
    expect(screen.getByText('Every request gets built. Your product gets heavier, and you pay to maintain features nobody uses.')).toBeInTheDocument()
    expect(screen.queryByTestId('factory-flow')).not.toBeInTheDocument()
  })

  it('opens on why it happens now, then the picture, then the name for it', () => {
    renderOpen(<Problem />)
    const line = screen.getByText('A feature used to take months, so most requests died in the queue. Now the factory ships them all.')
    const flow = screen.getByTestId('factory-flow')
    expect(follows(line, flow)).toBe(true)
    expect(follows(flow, screen.getByText('That is feature slop.'))).toBe(true)
    expect(within(flow).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual([
      "What it's fed",
      'Your software factory',
      'What it costs you',
    ])
  })

  it('offers the video without opening the section, as one closed line', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<Problem />)
    const cue = screen.getByTestId('problem-video-cue')
    expect(cue.querySelector('img')).toBeNull()
    expect(screen.queryByTestId('problem-video-player')).not.toBeInTheDocument()

    await userEvent.click(within(cue).getByRole('button', { name: `Play video: ${problemVideo.label} (1 minute 29 seconds)` }))
    expect(screen.getByTestId('problem-video-player')).toHaveAttribute('src', `${VIDEO_HOST}/ttb-speed-liability.mp4`)
    play.mockRestore()
  })

  it('does not give the answer away: no discovery, no promise, no slides, no way to book', () => {
    const { container } = renderOpen(<Problem />)
    expect(container).not.toHaveTextContent(/discovery|Most factories are built for delivery|At Time To Build/i)
    expect(screen.queryByRole('button', { name: /eight slides/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).toBeNull()
  })
})
