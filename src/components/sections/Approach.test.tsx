import { describe, it, expect } from 'vitest'
import { userEvent } from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { Approach } from './Approach'
import { approach, teamOs } from '@/content'

const ritualTitles = [
  'Customer Interviews', 'Opportunity Map', 'Build Signals',
  'Weekly Priorities', 'Outcome Goals', 'Decision Log',
  'Factory Retro', 'Factory Review', 'Customer Health',
]

describe('Approach', () => {
  it('renders the section heading', () => {
    render(<Approach />)
    expect(screen.getByRole('heading', { level: 2, name: 'My approach' })).toBeInTheDocument()
  })

  it('says Michael delivers three things, alongside the leadership and the team', () => {
    render(<Approach />)
    expect(
      screen.getByText('I deliver three things. I work alongside your leadership and your team to put them in place.')
    ).toBeInTheDocument()
    expect(screen.queryByText(/CPO|CTO|product partner|product leadership/)).not.toBeInTheDocument()
  })

  it('does not offer forward-deployed engineering or product management', () => {
    const { container } = render(<Approach />)
    expect(container).not.toHaveTextContent(/forward-deployed/i)
    expect(container).not.toHaveTextContent(/product management/i)
  })

  it('gives each of the three cards its own icon', () => {
    const { container } = render(<Approach />)
    const icons = Array.from(container.querySelectorAll('ol > li [data-icon]')).map((icon) => icon.getAttribute('data-icon'))
    expect(icons).toEqual(['discovery', 'team', 'service'])
  })

  it('labels the three cards as deliverables 1 to 3', () => {
    render(<Approach />)
    const cards = screen.getAllByTestId('approach-deliverable')
    expect(cards).toHaveLength(3)
    cards.forEach((card, index) => {
      expect(card).toHaveTextContent(new RegExp(`^Deliverable ${index + 1}`))
    })
    expect(cards.map((card) => within(card).getByRole('heading', { level: 3 }).textContent)).toEqual([
      'A continuous discovery model',
      'The team',
      'A service model',
    ])
  })

  it('describes each deliverable in the first person', () => {
    render(<Approach />)
    const [discovery, team, service] = screen.getAllByTestId('approach-deliverable')
    expect(discovery).toHaveTextContent('I deliver the processes, rituals and tools that keep you building with your customers')
    expect(team).toHaveTextContent('I define and build the team that runs your factory as a product.')
    expect(service).toHaveTextContent('I deliver the service model attached to your factory, one you can monetize.')
    expect(service).toHaveTextContent('That tailoring is what customers pay for.')
  })

  it('has no tools row: the hero already names the tools', () => {
    render(<Approach />)
    expect(screen.queryByRole('list', { name: /tools/i })).not.toBeInTheDocument()
    expect(screen.queryByText(/Tools we work with/i)).not.toBeInTheDocument()
    expect(screen.queryByAltText('Lovable logo')).not.toBeInTheDocument()
    expect('toolsLabel' in approach).toBe(false)
  })

  it('no longer shows the rituals as a section of their own', () => {
    render(<Approach />)
    expect(screen.queryByRole('heading', { name: /How do you avoid shipping more features/i })).not.toBeInTheDocument()
    expect(screen.queryAllByTestId('team-os-product')).toHaveLength(0)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('makes deliverable 1, and only deliverable 1, open something', () => {
    render(<Approach />)
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(1)
    expect(buttons[0]).toHaveAccessibleName(/See the nine rituals/)
    expect(screen.getAllByTestId('approach-deliverable')[0]).toContainElement(buttons[0])
  })

  describe('discovery modal', () => {
    const open = async () => {
      const user = userEvent.setup()
      render(<Approach />)
      const trigger = screen.getByRole('button', { name: /See the nine rituals/ })
      await user.click(trigger)
      return { user, trigger, dialog: screen.getByRole('dialog') }
    }

    it('opens from deliverable 1 with the question as its title', async () => {
      const { dialog } = await open()
      expect(dialog).toHaveAttribute('aria-modal', 'true')
      expect(dialog).toHaveAccessibleName('How do you avoid shipping more features, faster, that nobody needed?')
      expect(dialog.parentElement).toBe(document.body)
      expect(dialog).toContainElement(document.activeElement as HTMLElement)
      expect(document.body.style.overflow).toBe('hidden')
    })

    it('opens from the keyboard', async () => {
      const user = userEvent.setup()
      render(<Approach />)
      screen.getByRole('button', { name: /See the nine rituals/ }).focus()
      await user.keyboard('{Enter}')
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('shows the intro, all nine rituals and the closing line', async () => {
      const { dialog } = await open()
      expect(within(dialog).getByText(/software factory turns into a feature factory/i)).toBeInTheDocument()
      expect(within(dialog).getAllByTestId('team-os-product')).toHaveLength(9)
      for (const title of ritualTitles) {
        expect(within(dialog).getByRole('heading', { level: 4, name: title })).toBeInTheDocument()
      }
      expect(within(dialog).getByText(teamOs.closing)).toBeInTheDocument()
      expect(teamOs.closing).toMatch(/^I co-design all nine with your team\./)
      expect(within(dialog).getByText(/part of how the team works from week 1/i)).toBeInTheDocument()
    })

    it('groups the rituals by job, three per job', async () => {
      const { dialog } = await open()
      for (const job of ['Understand customers', 'Decide what to build', 'Improve the factory']) {
        const group = within(dialog).getByRole('group', { name: job })
        expect(within(group).getAllByTestId('team-os-product')).toHaveLength(3)
      }
    })

    it('does not mention the tools', async () => {
      const { dialog } = await open()
      expect(dialog).not.toHaveTextContent(/Tools we work with|Lovable|Claude/i)
    })

    it('closes on Escape and returns focus to the card button', async () => {
      const { user, trigger } = await open()
      await user.keyboard('{Escape}')
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(trigger).toHaveFocus()
      expect(document.body.style.overflow).not.toBe('hidden')
    })

    it('closes on the backdrop and on the Close button', async () => {
      const { user, trigger } = await open()
      await user.click(screen.getByTestId('discovery-backdrop'))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      await user.click(trigger)
      await user.click(screen.getByRole('button', { name: 'Close' }))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })
})
