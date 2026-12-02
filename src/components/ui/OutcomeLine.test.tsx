import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { OutcomeLine } from './OutcomeLine'

function preferReducedMotion(reduce: boolean) {
  vi.mocked(window.matchMedia).mockImplementation(
    (query: string) =>
      ({
        matches: reduce && query.includes('prefers-reduced-motion'),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }) as unknown as MediaQueryList
  )
}

describe('OutcomeLine', () => {
  afterEach(() => preferReducedMotion(false))

  it('labels both ends and hides the picture from screen readers', () => {
    render(<OutcomeLine from="Features" to="Outcomes" />)
    const line = screen.getByTestId('outcome-line')
    expect(line).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('Features')).toBeInTheDocument()
    expect(screen.getByText('Outcomes')).toBeInTheDocument()
  })

  it('sends items along the line, each starting part-way so the line is full at once', () => {
    const { container } = render(<OutcomeLine from="Features" to="Outcomes" />)
    expect(container.querySelector('svg')).toHaveAttribute('data-motion', 'moving')
    const items = Array.from(container.querySelectorAll<SVGGElement>('.outcome-item'))
    expect(items).toHaveLength(7)
    expect(new Set(items.map((item) => item.style.animationDelay)).size).toBe(7)
  })

  it('stands still for reduced motion: squares before the factory, dots after it', () => {
    preferReducedMotion(true)
    const { container } = render(<OutcomeLine from="Features" to="Outcomes" />)
    expect(container.querySelector('svg')).toHaveAttribute('data-motion', 'static')
    expect(container.querySelectorAll('.outcome-item')).toHaveLength(0)
    expect(container.querySelectorAll('rect')).toHaveLength(3)
    // Three outcome dots, plus the three circles that draw the factory.
    expect(container.querySelectorAll('circle')).toHaveLength(6)
  })
})
