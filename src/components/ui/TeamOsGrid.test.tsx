import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, within } from '@/test/test-utils'
import { stepForProgress } from '@/content'
import { TeamOsGrid } from './TeamOsGrid'

const titles = ['Customer Interviews', 'Opportunity Map', 'Build Signals', 'Weekly Priorities', 'Outcome Goals', 'Decision Log', 'Factory Retro', 'Factory Review', 'Customer Health']

/** Makes window.matchMedia answer yes to the listed queries only. */
function mockMedia(matching: string[]) {
  const original = window.matchMedia
  window.matchMedia = ((query: string) => ({
    matches: matching.includes(query),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
  })) as typeof window.matchMedia
  return () => {
    window.matchMedia = original
  }
}

const WIDE = '(min-width: 1024px)'
const TALL = '(min-height: 730px)'
const REDUCED = '(prefers-reduced-motion: reduce)'

describe('TeamOsGrid', () => {
  let restore: (() => void) | undefined
  afterEach(() => {
    restore?.()
    restore = undefined
  })

  const revealed = () => screen.getAllByTestId('team-os-product').filter((el) => el.dataset.revealed === 'true')

  it('opens on the three roles only, with all nine products already in the DOM', () => {
    restore = mockMedia([WIDE, TALL])
    render(<TeamOsGrid />)

    const track = screen.getByTestId('team-os-track')
    expect(track.dataset.mode).toBe('pinned')
    expect(track.dataset.step).toBe('0')
    expect(track.style.height).toBe('240vh')

    for (const role of ['Understand customers', 'Decide what to build', 'Improve the factory']) {
      expect(screen.getByRole('heading', { level: 4, name: role })).toBeInTheDocument()
    }
    expect(screen.getAllByTestId('team-os-product')).toHaveLength(9)
    expect(revealed()).toHaveLength(0)
    for (const title of titles) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
  })

  it('adds one rhythm per scroll step: every week, every quarter, always on', () => {
    expect(stepForProgress(0)).toBe(0)
    expect(stepForProgress(0.1)).toBe(1)
    expect(stepForProgress(0.5)).toBe(2)
    expect(stepForProgress(0.7)).toBe(3)
    expect(stepForProgress(1)).toBe(3)
  })

  it('shows everything at once when the visitor prefers reduced motion', () => {
    restore = mockMedia([WIDE, TALL, REDUCED])
    render(<TeamOsGrid />)

    const track = screen.getByTestId('team-os-track')
    expect(track.dataset.mode).toBe('static')
    expect(track.dataset.step).toBe('3')
    expect(track.style.height).toBe('')
    expect(revealed()).toHaveLength(9)
  })

  it('stacks without pinning on small screens and keeps each card labelled with its role', () => {
    restore = mockMedia([])
    render(<TeamOsGrid />)

    const track = screen.getByTestId('team-os-track')
    expect(track.dataset.mode).toBe('flow')
    expect(track.style.height).toBe('')

    const direction = screen.getByRole('group', { name: 'Decide what to build' })
    for (const title of ['Weekly Priorities', 'Outcome Goals', 'Decision Log']) {
      expect(within(direction).getByRole('heading', { name: title })).toBeInTheDocument()
    }
    // Stacked order follows the story: roles, then every week, every quarter, always on.
    const order = (title: string) =>
      Number((screen.getByRole('heading', { name: title }).closest('[data-testid="team-os-product"]') as HTMLElement).style.order)
    expect(order('Factory Retro')).toBeLessThan(order('Outcome Goals'))
    expect(order('Customer Health')).toBeGreaterThan(order('Factory Review'))
  })

  it('names the three rhythms', () => {
    render(<TeamOsGrid />)
    for (const rhythm of ['Every week', 'Every quarter', 'Always on']) {
      expect(screen.getByText(rhythm)).toBeInTheDocument()
    }
  })
})
