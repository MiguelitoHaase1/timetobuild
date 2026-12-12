import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { OutcomeConveyor } from './OutcomeConveyor'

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

const LABEL = 'Code rolls out of the factory and comes out as outcomes.'

describe('OutcomeConveyor', () => {
  afterEach(() => preferReducedMotion(false))

  it('is one image with a sentence for a label, and no text of its own', () => {
    render(<OutcomeConveyor label={LABEL} />)
    const picture = screen.getByRole('img', { name: LABEL })
    expect(picture.tagName.toLowerCase()).toBe('svg')
    expect(picture.querySelectorAll('text')).toHaveLength(0)
    expect(picture.textContent).toBe('')
  })

  it('shows the whole story: factory, discovery ring, three outcomes', () => {
    render(<OutcomeConveyor label={LABEL} />)
    expect(screen.getByTestId('conveyor-factory')).toBeInTheDocument()
    expect(screen.getByTestId('conveyor-discovery')).toBeInTheDocument()
    expect(screen.getAllByTestId('conveyor-outcome')).toHaveLength(3)
    const picture = screen.getByRole('img')
    expect(picture.querySelector('.conveyor-check')).not.toBeNull()
    expect(picture.querySelector('.conveyor-arrow')).not.toBeNull()
    expect(picture.querySelectorAll('.conveyor-bar')).toHaveLength(3)
  })

  it('sends three code windows along the belt, each starting part-way so the belt is full at once', () => {
    render(<OutcomeConveyor label={LABEL} />)
    const picture = screen.getByRole('img')
    expect(picture).toHaveAttribute('data-motion', 'moving')
    const windows = Array.from(picture.querySelectorAll<SVGGElement>('.conveyor-window'))
    expect(windows).toHaveLength(3)
    expect(new Set(windows.map((item) => item.style.animationDelay)).size).toBe(3)
    expect(picture.querySelectorAll('.conveyor-roller').length).toBeGreaterThan(10)
  })

  it('stands still for reduced motion, with the scene complete', () => {
    preferReducedMotion(true)
    render(<OutcomeConveyor label={LABEL} />)
    const picture = screen.getByRole('img', { name: LABEL })
    expect(picture).toHaveAttribute('data-motion', 'static')
    // No travelling windows: two stand on the belt between the factory and the ring.
    expect(picture.querySelectorAll('.conveyor-window')).toHaveLength(0)
    expect(screen.getAllByTestId('conveyor-window')).toHaveLength(2)
    // The outcome marks are drawn in place. Their motion is CSS behind prefers-reduced-motion: no-preference.
    expect(screen.getAllByTestId('conveyor-outcome')).toHaveLength(3)
    expect(picture.querySelector('.conveyor-check')).not.toBeNull()
    expect(picture.querySelectorAll('.conveyor-bar')).toHaveLength(3)
    expect(picture.innerHTML).not.toMatch(/animation-delay/)
  })

  it('keeps every animation rule behind the no-preference media query', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/index.css', 'utf8')
    const gate = css.indexOf('@media (prefers-reduced-motion: no-preference)')
    expect(gate).toBeGreaterThan(-1)
    const rules = [...css.matchAll(/\.conveyor-[a-z0-9-]+ \{[^}]*animation:/g)]
    // Only the windows and the belt move in the notebook version.
    expect(rules).toHaveLength(2)
    for (const rule of rules) expect(rule.index).toBeGreaterThan(gate)
  })
})
