import { describe, it, expect, vi, afterEach } from 'vitest'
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

  it('closes on what Michael does about it, with a link to the deliverables', () => {
    render(<Problem />)
    const promise = screen.getByText('At Time To Build, I make sure your software factory has great, fast discovery built in.')
    expect(follows(screen.getByTestId('problem-statement'), promise)).toBe(true)
    const link = screen.getByRole('link', { name: 'See what I deliver' })
    expect(link).toHaveAttribute('href', '#approach')
    expect(follows(promise, link)).toBe(true)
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
