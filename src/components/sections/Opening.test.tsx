import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Opening } from './Opening'
import { VIDEO_HOST } from '@/content/hero'

describe('Opening', () => {
  it('names the problem the film is about', () => {
    render(<Opening />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('AI at work has one problem.')
    expect(screen.getByText(/Michael Haase explains it in one minute/i)).toBeInTheDocument()
  })

  it('shows the film itself at the top, not a button that leads to it', () => {
    render(<Opening />)
    const video = screen.getByTestId('opening-film')
    expect(video).toHaveAttribute('src', `${VIDEO_HOST}/ai-at-work-one-problem.mp4`)
    expect(video).toHaveAttribute('poster', '/videos/ai-at-work-one-problem-poster.jpg')
  })

  it('has no trace of the Superman opening', () => {
    const { container } = render(<Opening />)
    expect(container.innerHTML).not.toMatch(/superman|superpower|before-hero/i)
    expect(screen.queryByTestId('scroll-sequence-container')).not.toBeInTheDocument()
  })
})
