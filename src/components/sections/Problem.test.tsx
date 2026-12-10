import { describe, it, expect, vi, afterEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { Problem } from './Problem'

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

  it('is a section of its own, on ember, sliding over the section before it', () => {
    const { container } = render(<Problem />)
    const section = screen.getByTestId('problem-section')
    expect(section.tagName).toBe('SECTION')
    expect(section).toHaveAttribute('id', 'problem')
    expect(section).toHaveClass('bg-ember', 'text-cream', 'sheet')
    expect(section).not.toHaveClass('bg-charcoal')
    expect(container.querySelectorAll('section')).toHaveLength(1)
    expect(screen.queryByTestId('bloom-field')).not.toBeInTheDocument()
  })

  it('names itself "The problem" in cream, not coral: coral is too faint on ember', () => {
    render(<Problem />)
    const eyebrow = screen.getByText('The problem')
    expect(eyebrow).toHaveClass('text-cream')
    expect(eyebrow).not.toHaveClass('text-coral')
  })

  it('states the problem as one big statement, ending on "business outcomes." as a cream mark', () => {
    render(<Problem />)
    const statement = screen.getByTestId('problem-statement')
    expect(statement).toHaveTextContent(
      'Most factories are built for delivery. Discovery decides whether they produce business outcomes.'
    )
    expect(statement.className).toMatch(/font-serif/)
    expect(statement.className).toMatch(/clamp\(2rem,5\.6vw,4\.25rem\)/)
    const punch = within(statement).getByTestId('problem-punch')
    expect(punch).toHaveTextContent(/^business outcomes\.$/)
    expect(punch).toHaveClass('bg-cream', 'text-ember', 'whitespace-nowrap')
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
