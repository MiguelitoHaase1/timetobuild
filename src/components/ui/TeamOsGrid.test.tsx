import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@/test/test-utils'
import { teamOs } from '@/content'
import { TeamOsGrid } from './TeamOsGrid'

const titles = ['Customer Interviews', 'Opportunity Map', 'Build Signals', 'Weekly Priorities', 'Outcome Goals', 'Decision Log', 'Factory Retro', 'Factory Review', 'Customer Health']

describe('TeamOsGrid', () => {
  it('shows all nine rituals at once, with no scroll story', () => {
    render(<TeamOsGrid />)
    expect(screen.getAllByTestId('team-os-product')).toHaveLength(9)
    for (const title of titles) {
      expect(screen.getByRole('heading', { level: 4, name: title })).toBeVisible()
    }
    expect(screen.queryByTestId('team-os-track')).not.toBeInTheDocument()
    expect('steps' in teamOs).toBe(false)
  })

  it('groups the rituals under the three jobs of the product team', () => {
    render(<TeamOsGrid />)
    for (const role of ['Understand customers', 'Decide what to build', 'Improve the factory']) {
      expect(screen.getByRole('heading', { level: 3, name: role })).toBeInTheDocument()
    }
    const direction = screen.getByRole('group', { name: 'Decide what to build' })
    for (const title of ['Weekly Priorities', 'Outcome Goals', 'Decision Log']) {
      expect(within(direction).getByRole('heading', { name: title })).toBeInTheDocument()
    }
  })

  it('runs every job through the three rhythms in the same order', () => {
    render(<TeamOsGrid />)
    for (const row of teamOs.rows) {
      const cards = within(screen.getByRole('group', { name: row.label })).getAllByTestId('team-os-product')
      expect(cards.map((card) => card.dataset.cadence)).toEqual(['week', 'quarter', 'always'])
    }
  })

  it('names the three rhythms as column headings and on every card', () => {
    render(<TeamOsGrid />)
    expect(screen.getAllByTestId('team-os-cadence').map((el) => el.textContent)).toEqual(['Every week', 'Every quarter', 'Always on'])
    for (const rhythm of ['Every week', 'Every quarter', 'Always on']) {
      // One column heading plus one tag on each of the three cards in that rhythm.
      expect(screen.getAllByText(rhythm)).toHaveLength(4)
    }
  })
})
