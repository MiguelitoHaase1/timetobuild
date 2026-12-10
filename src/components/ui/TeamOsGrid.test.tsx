import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@/test/test-utils'
import { teamOs } from '@/content'
import { TeamOsGrid } from './TeamOsGrid'

const titles = ['Customer Interviews', 'Opportunity Map', 'Customer Health', 'Weekly Priorities', 'Outcome Goals', 'Decision Log', 'Factory Retro', 'Factory Review', 'Continuous improvement']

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

  it('numbers the rituals 01 to 09 in reading order: across, then down', () => {
    render(<TeamOsGrid />)
    const numbers = screen.getAllByTestId('team-os-product').map((card) => card.querySelector('span')?.textContent)
    expect(numbers).toEqual(['01', '02', '03', '04', '05', '06', '07', '08', '09'])
  })

  it('puts Customer Health top right, and Continuous improvement bottom right, with Build Signals gone', () => {
    render(<TeamOsGrid />)
    const lastCard = (job: string) => within(screen.getByRole('group', { name: job })).getAllByTestId('team-os-product')[2]
    const health = lastCard('Understand customers')
    expect(within(health).getByRole('heading', { level: 4 })).toHaveTextContent('Customer Health')
    expect(health).toHaveTextContent(/^03/)
    const adapt = lastCard('Improve the factory')
    expect(within(adapt).getByRole('heading', { level: 4 })).toHaveTextContent('Continuous improvement')
    expect(adapt).toHaveTextContent(/^09/)
    expect(adapt).toHaveTextContent(
      'Based on all the context above, AI ships variants behind flags, runs evals and watches results. Then it helps the team decide: double down, pivot or roll back?'
    )
    // A loop with an arrow going up: continuous improvement, not a fork.
    expect(adapt.querySelector('svg')).toHaveAttribute('data-icon', 'improve')
    expect(screen.queryByText('Build Signals')).not.toBeInTheDocument()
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
