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

  it('does not offer forward-deployed engineering or product management on the page itself', () => {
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

  it('makes each card itself the button, named by its title', () => {
    render(<Approach />)
    const cards = screen.getAllByTestId('approach-deliverable')
    const buttons = screen.getAllByRole('button')
    expect(buttons.map((button) => button.textContent)).toEqual(['A continuous discovery model', 'The team', 'A service model'])
    buttons.forEach((button, index) => {
      expect(cards[index]).toContainElement(button)
      expect(button).toHaveAttribute('aria-haspopup', 'dialog')
      // The button's ::after is stretched over the whole card.
      expect(button.className).toMatch(/after:absolute/)
      expect(button.className).toMatch(/after:inset-0/)
      expect(button.closest('article')).toHaveClass('relative')
    })
  })

  it('hints quietly that each card opens, without a pill', () => {
    render(<Approach />)
    const hints = screen.getAllByTestId('approach-open-hint')
    expect(hints.map((hint) => hint.textContent)).toEqual(['Open the nine rituals', 'Open the team', 'Open the two roles'])
    for (const hint of hints) {
      expect(hint.className).not.toMatch(/rounded-full|border-2/)
      expect(hint.querySelector('svg')).not.toBeNull()
    }
    expect(screen.queryByRole('button', { name: /See the nine rituals/ })).not.toBeInTheDocument()
    expect(screen.queryByText(/See the nine rituals/)).not.toBeInTheDocument()
    expect(screen.getAllByRole('button')[0]).toHaveAccessibleDescription('Open the nine rituals')
  })

  it.each([
    ['A continuous discovery model', 'How do you avoid shipping more features, faster, that nobody needed?'],
    ['The team', 'The team that runs the factory'],
    ['A service model', 'The service model you can monetize'],
  ])('opens the right modal from "%s", and Escape closes it', async (card, title) => {
    const user = userEvent.setup()
    render(<Approach />)
    const trigger = screen.getByRole('button', { name: card })
    trigger.focus()
    await user.keyboard('{Enter}')
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAccessibleName(title)
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog.parentElement).toBe(document.body)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  describe('team constellation modal', () => {
    const open = async () => {
      const user = userEvent.setup()
      render(<Approach />)
      await user.click(screen.getByRole('button', { name: 'The team' }))
      return { user, dialog: screen.getByRole('dialog', { name: 'The team that runs the factory' }) }
    }

    it('says who is on the team and how they work', async () => {
      const { dialog } = await open()
      expect(dialog).toHaveTextContent('You need product managers, UX designers and engineers. All of them work as builders.')
      expect(dialog).toHaveTextContent('treat the factory as a product they keep improving as they learn with customers')
    })

    it('shows three personas around the factory, each one a builder', async () => {
      const { dialog } = await open()
      const personas = within(dialog).getAllByTestId('team-persona')
      expect(personas.map((persona) => within(persona).getByRole('heading', { level: 3 }).textContent)).toEqual([
        'Product manager',
        'UX designer',
        'Engineer',
      ])
      for (const persona of personas) {
        expect(within(persona).getByTestId('team-builder-badge')).toHaveTextContent('Builder')
        expect(persona).toHaveTextContent(/Owns/)
      }
      expect(within(dialog).getByTestId('team-centre')).toHaveTextContent('The factory, as a product')
      // A constellation, not an org chart: the three are siblings in one list around the centre.
      const list = personas[0].parentElement as HTMLElement
      expect(personas.every((persona) => persona.parentElement === list)).toBe(true)
      expect(list).toContainElement(within(dialog).getByTestId('team-centre'))
      expect(dialog).not.toHaveTextContent(/reports to|manager of|head of/i)
    })

    it('lists the five team-wide rituals, in the words of the nine', async () => {
      const { dialog } = await open()
      expect(within(dialog).getByRole('heading', { level: 3, name: 'What makes the team work' })).toBeInTheDocument()
      const rituals = within(dialog).getAllByTestId('team-ritual')
      expect(rituals.map((ritual) => ritual.querySelector('b')?.textContent)).toEqual([
        'Customer Interviews',
        'Weekly Priorities',
        'Factory Retro',
        'Outcome Goals',
        'Factory Review',
      ])
      const all = teamOs.rows.flatMap((row) => [...row.products])
      for (const ritual of rituals) {
        const source = all.find((product) => product.title === ritual.querySelector('b')?.textContent)
        expect(ritual).toHaveTextContent(source?.description ?? 'missing')
      }
    })
  })

  describe('service model modal', () => {
    const open = async () => {
      const user = userEvent.setup()
      render(<Approach />)
      await user.click(screen.getByRole('button', { name: 'A service model' }))
      return { user, dialog: screen.getByRole('dialog', { name: 'The service model you can monetize' }) }
    }

    it('ties back to tailoring', async () => {
      const { dialog } = await open()
      expect(dialog).toHaveTextContent('Software is close to free, so customers pay for tailoring.')
    })

    it('shows both roles, each with a purpose and three things they do', async () => {
      const { dialog } = await open()
      const [strategist, engineer] = within(dialog).getAllByTestId('service-role')
      expect(within(strategist).getByRole('heading', { level: 3 })).toHaveTextContent('Forward-deployed strategist')
      expect(strategist).toHaveTextContent('Makes sure the right thing gets built.')
      expect(strategist).toHaveTextContent("Finds the customer's real problem.")
      expect(strategist).toHaveTextContent('good discovery')
      expect(within(engineer).getByRole('heading', { level: 3 })).toHaveTextContent('Forward-deployed engineer')
      expect(engineer).toHaveTextContent('Sets up the pipes and integrations.')
      expect(engineer).toHaveTextContent("Connects the factory to the customer's agents and data.")
      expect(within(strategist).getAllByRole('listitem')).toHaveLength(3)
      expect(within(engineer).getAllByRole('listitem')).toHaveLength(3)
    })

    it('frames them as roles in the client\'s service model, not staff Michael brings', async () => {
      const { dialog } = await open()
      expect(within(dialog).getByTestId('service-together')).toHaveTextContent(
        'Together: tailored software for each customer, on top of your factory.'
      )
      expect(dialog).toHaveTextContent('Both are roles in your service model. Your people fill them.')
      expect(dialog).toHaveTextContent('I help you define them and build the team.')
      expect(dialog).not.toHaveTextContent(/my engineers|my strategists|I provide|I bring/i)
    })
  })

  describe('discovery modal', () => {
    const open = async () => {
      const user = userEvent.setup()
      render(<Approach />)
      const trigger = screen.getByRole('button', { name: 'A continuous discovery model' })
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
      screen.getByRole('button', { name: 'A continuous discovery model' }).focus()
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
