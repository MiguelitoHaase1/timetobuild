import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { follows, render, screen, within } from '@/test/test-utils'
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

  it('says why it happens now, in two short sentences under the heading', () => {
    render(<Problem />)
    const line = screen.getByText('A feature used to take months, so most requests died in the queue. Now the factory ships them all.')
    expect(follows(screen.getByRole('heading', { level: 2 }), line)).toBe(true)
    expect(follows(line, screen.getByTestId('factory-flow'))).toBe(true)
  })

  it('shows the picture: what it is fed, the factory, what it costs you', () => {
    render(<Problem />)
    const flow = screen.getByTestId('factory-flow')
    expect(within(flow).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual([
      "What it's fed",
      'Your software factory',
      'What it costs you',
    ])
  })

  it('names it under the picture, then offers the video as one closed line', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<Problem />)
    const verdict = screen.getByText('That is feature slop.')
    const cue = screen.getByTestId('problem-video-cue')
    expect(follows(screen.getByTestId('factory-flow'), verdict)).toBe(true)
    expect(follows(verdict, cue)).toBe(true)
    expect(cue.querySelector('img')).toBeNull()
    expect(screen.queryByTestId('problem-video-player')).not.toBeInTheDocument()

    await userEvent.click(within(cue).getByRole('button', { name: `Play video: ${problemVideo.label} (1 minute 29 seconds)` }))
    expect(screen.getByTestId('problem-video-player')).toHaveAttribute('src', `${VIDEO_HOST}/ttb-speed-liability.mp4`)
    play.mockRestore()
  })

  it('does not give the answer away: no discovery, no promise, no slides, no way to book', () => {
    const { container } = render(<Problem />)
    expect(container).not.toHaveTextContent(/discovery|Most factories are built for delivery|At Time To Build/i)
    expect(screen.queryByRole('button', { name: /eight slides/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).toBeNull()
  })
})
