import { describe, it, expect, afterEach, vi } from 'vitest'
import { follows, mockReducedMotion, render, screen, within } from '@/test/test-utils'
import { FactoryFlow } from './FactoryFlow'

const items = (testId: string) =>
  within(screen.getByTestId(testId))
    .getAllByRole('listitem')
    .map((item) => item.textContent)

// Scrolled into view or not: the test decides.
let inView = false
vi.mock('framer-motion', async (original) => ({ ...(await original<typeof import('framer-motion')>()), useInView: () => inView }))

describe('FactoryFlow', () => {
  let restore = () => {}
  afterEach(() => {
    restore()
    inView = false
  })

  it('lists the three things the factory is fed', () => {
    render(<FactoryFlow />)
    expect(within(screen.getByTestId('flow-fed')).getByRole('heading', { level: 3 })).toHaveTextContent("What it's fed")
    expect(items('flow-fed')).toEqual(['Every customer request', 'Every sales promise', 'Every idea from a meeting'])
  })

  it('names the factory and says it builds all of it', () => {
    render(<FactoryFlow />)
    const factory = screen.getByTestId('flow-factory')
    expect(within(factory).getByRole('heading', { level: 3 })).toHaveTextContent('Your software factory')
    expect(factory).toHaveTextContent('Builds all of it, fast')
  })

  it('lists the three costs, one line each', () => {
    render(<FactoryFlow />)
    expect(within(screen.getByTestId('flow-costs')).getByRole('heading', { level: 3 })).toHaveTextContent('What it costs you')
    expect(items('flow-costs')).toEqual([
      'Your product gets heavier',
      "Customers can't find what they came for",
      'You pay to maintain features nobody uses',
    ])
  })

  it('reads as a flow in the page: fed, then the factory, then the costs', () => {
    render(<FactoryFlow />)
    const [fed, factory, costs] = ['flow-fed', 'flow-factory', 'flow-costs'].map((id) => screen.getByTestId(id))
    expect(follows(fed, factory)).toBe(true)
    expect(follows(factory, costs)).toBe(true)
  })

  it('is complete before anything plays: no words wait hidden for the animation', () => {
    render(<FactoryFlow />)
    const flow = screen.getByTestId('factory-flow')
    expect(flow).toHaveAttribute('data-play', 'still')
    for (const element of flow.querySelectorAll<HTMLElement>('h3, li, p')) {
      expect(element.className, element.textContent ?? '').not.toMatch(/opacity-0|invisible|hidden/)
      expect(element.style.opacity).not.toBe('0')
    }
  })

  it('plays once it scrolls into view', () => {
    inView = true
    render(<FactoryFlow />)
    expect(screen.getByTestId('factory-flow')).toHaveAttribute('data-play', 'in')
    expect(screen.getByTestId('flow-costs')).toHaveAttribute('data-play', 'in')
  })

  it('stays still for reduced motion, also in view', () => {
    inView = true
    restore = mockReducedMotion(true)
    render(<FactoryFlow />)
    expect(screen.getByTestId('factory-flow')).toHaveAttribute('data-play', 'still')
    expect(screen.getByTestId('flow-costs')).toHaveAttribute('data-play', 'still')
    expect(items('flow-costs')).toHaveLength(3)
  })

  it('keeps its moving extras away from screen readers', () => {
    render(<FactoryFlow />)
    for (const drawing of screen.getByTestId('factory-flow').querySelectorAll('svg, .flow-ghost')) {
      expect(drawing.closest('[aria-hidden="true"]')).not.toBeNull()
    }
  })
})
