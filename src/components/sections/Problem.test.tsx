import { describe, it, expect, vi, afterEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { Problem } from './Problem'
import { VIDEO_HOST, fullStoryVideo } from '@/content/hero'

const follows = (first: Element, second: Element) =>
  Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING)

function preferReducedMotion(reduce: boolean) {
  vi.mocked(window.matchMedia).mockImplementation(
    (query: string) =>
      ({
        matches: reduce && query.includes('prefers-reduced-motion'),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
      }) as unknown as MediaQueryList
  )
}

describe('Problem', () => {
  afterEach(() => preferReducedMotion(false))

  it('is a section of its own, on white after the navy of Why now', () => {
    const { container } = render(<Problem />)
    const section = screen.getByTestId('problem-section')
    expect(section.tagName).toBe('SECTION')
    expect(section).toHaveAttribute('id', 'problem')
    expect(section).toHaveClass('bg-cream', 'text-text-primary', 'sheet')
    expect(section).not.toHaveClass('bg-charcoal')
    expect(container.querySelectorAll('section')).toHaveLength(1)
    expect(screen.queryByTestId('bloom-field')).not.toBeInTheDocument()
  })

  it('has no small uppercase label over the statement: the statement says what the section is', () => {
    render(<Problem />)
    expect(screen.queryByText('The problem')).not.toBeInTheDocument()
  })

  it('opens on the cause, tied to the factory, and what it costs the business', () => {
    render(<Problem />)
    const cause = screen.getByTestId('problem-cause')
    expect(cause).toHaveTextContent("Your software factory builds whatever it's fed.")
    expect(within(cause).getByTestId('problem-cause-punch')).toHaveTextContent(/^whatever it's fed\.$/)
    expect(within(cause).getByTestId('problem-cause-punch')).toHaveClass('bg-coral', 'text-white')
    const cost = screen.getByText(
      'A feature used to take months, so most requests died in the queue. Now the factory ships them all. Your product gets heavier, customers can\'t find what they came for, and you pay to maintain features nobody uses. That is feature slop.'
    )
    expect(follows(cause, cost)).toBe(true)
    expect(follows(cost, screen.getByTestId('problem-statement'))).toBe(true)
  })

  it('states the problem as one big statement, ending on "business outcomes." as a rust mark', () => {
    render(<Problem />)
    const statement = screen.getByTestId('problem-statement')
    expect(statement).toHaveTextContent(
      'Most factories are built for delivery. Discovery decides whether they produce business outcomes.'
    )
    expect(statement.className).toMatch(/font-heading/)
    expect(statement.className).toMatch(/clamp\(2rem,5\.6vw,4\.25rem\)/)
    const punch = within(statement).getByTestId('problem-punch')
    expect(punch).toHaveTextContent(/^business outcomes\.$/)
    expect(punch).toHaveClass('bg-coral', 'text-white', 'whitespace-nowrap')
  })

  it('closes on what Michael does about it, then a small closed box that shows slide 1 of the eight slides', () => {
    render(<Problem />)
    const promise = screen.getByText('At Time To Build, I make sure your software factory has great, fast discovery built in.')
    expect(follows(screen.getByTestId('problem-statement'), promise)).toBe(true)
    expect(screen.queryByRole('link')).toBeNull()
    const toggle = screen.getByRole('button', { name: /eight slides/i })
    expect(follows(promise, toggle)).toBe(true)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle.querySelector('img')).toHaveAttribute('src', '/slides/slide-1.jpg')
    expect(screen.queryByRole('region', { name: 'Slides' })).not.toBeInTheDocument()
  })

  it('grows the box in place to show the slides, no pop-up, with next and back', async () => {
    render(<Problem />)
    const toggle = screen.getByRole('button', { name: /eight slides/i })
    await userEvent.click(toggle)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    const box = screen.getByTestId('problem-slides')
    expect(screen.getByTestId('problem-section')).toContainElement(box)
    expect(box).toContainElement(toggle)
    const deck = within(box).getByRole('region', { name: 'Slides' })
    const slides = within(deck).getAllByRole('img')
    expect(slides.map((slide) => slide.getAttribute('src'))).toEqual(
      [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/slides/slide-${n}.jpg`)
    )
    expect(slides[0]).toHaveAccessibleName('Coding got 10× faster. Did your apps get 10× better?')
    expect(within(box).getByTestId('slide-position')).toHaveTextContent('Slide 1 of 8')
    expect(within(box).getByRole('button', { name: 'Previous slide' })).toBeDisabled()
    await userEvent.click(within(box).getByRole('button', { name: 'Next slide' }))
    expect(within(box).getByTestId('slide-position')).toHaveTextContent('Slide 2 of 8')
    await userEvent.click(within(box).getByRole('button', { name: 'Go to slide 8' }))
    expect(within(box).getByTestId('slide-position')).toHaveTextContent('Slide 8 of 8')
    expect(within(box).getByRole('button', { name: 'Next slide' })).toBeDisabled()
  })

  it('shrinks back from the same button, or with Escape', async () => {
    render(<Problem />)
    const toggle = screen.getByRole('button', { name: /eight slides/i })
    await userEvent.click(toggle)
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('region', { name: 'Slides' })).not.toBeInTheDocument()
    await userEvent.click(toggle)
    await userEvent.click(screen.getByRole('button', { name: 'Next slide' }))
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('region', { name: 'Slides' })).not.toBeInTheDocument()
    expect(toggle).toHaveFocus()
  })

  it('makes the last slide a way to book 15 minutes', async () => {
    render(<Problem />)
    await userEvent.click(screen.getByRole('button', { name: /eight slides/i }))
    const book = within(screen.getByTestId('problem-slides')).getByRole('link', { name: /Book 15 minutes/i })
    expect(book).toHaveAttribute('href', 'https://hej-michael.lovable.app')
    expect(book.querySelector('img')).toHaveAttribute('src', '/slides/slide-8.jpg')
  })

  // Michael, 11 Dec 2026: the video is upfront, but with no thumbnail: one line saying what happens in it.
  it('offers the video as one line under the cause, before the big statement', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<Problem />)
    const cue = screen.getByTestId('problem-video-cue')
    // It is the spoken version of the cause, so it sits right under it, before the big statement.
    expect(follows(screen.getByText(/That is feature slop\./), cue)).toBe(true)
    expect(follows(cue, screen.getByTestId('problem-statement'))).toBe(true)
    expect(cue.querySelector('img')).toBeNull()
    expect(screen.queryByTestId('problem-video-player')).not.toBeInTheDocument()

    await userEvent.click(within(cue).getByRole('button', { name: `Play video: ${fullStoryVideo.label} (2 minutes 14 seconds)` }))
    expect(screen.getByTestId('problem-video-player')).toHaveAttribute('src', `${VIDEO_HOST}/ttb-the-problem.mp4#t=0.4`)
    play.mockRestore()
  })

  it('no longer hides a second copy of the video inside the slides', async () => {
    render(<Problem />)
    await userEvent.click(screen.getByRole('button', { name: /eight slides/i }))
    expect(within(screen.getByTestId('problem-slides')).queryByRole('button', { name: /play video/i })).not.toBeInTheDocument()
  })

  it('arrives word by word, and shows the whole statement at once for reduced motion', () => {
    const { unmount } = render(<Problem />)
    expect(screen.getByTestId('problem-statement').innerHTML).toMatch(/opacity:\s*0/)
    unmount()

    preferReducedMotion(true)
    render(<Problem />)
    const statement = screen.getByTestId('problem-statement')
    expect(statement).toHaveTextContent(
      'Most factories are built for delivery. Discovery decides whether they produce business outcomes.'
    )
    expect(statement.innerHTML).not.toMatch(/opacity:\s*0/)
  })
})
