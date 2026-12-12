import { describe, it, expect } from 'vitest'
import { userEvent } from '@testing-library/user-event'
import { follows, mockReducedMotion, render, renderOpen, screen, within } from '@/test/test-utils'
import { Approach } from './Approach'
import { approach, approachVideo, michael, serviceModel, teamConstellation, teamOs } from '@/content'

const ritualTitles = [
  'Customer Interviews', 'Opportunity Map', 'Customer Health',
  'Weekly Priorities', 'Outcome Goals', 'Decision Log',
  'Factory Retro', 'Factory Review', 'Continuous improvement',
]

describe('Approach', () => {
  it('opens on the statement as the section heading, ending on "business outcomes." as a rust mark', () => {
    render(<Approach />)
    const statement = screen.getByRole('heading', {
      level: 2,
      name: 'Most factories are built for delivery. Discovery decides whether they produce business outcomes.',
    })
    expect(within(statement).getByTestId('approach-statement')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
    const punch = within(statement).getByTestId('approach-punch')
    expect(punch).toHaveTextContent(/^business outcomes\.$/)
    expect(punch).toHaveClass('rust-mark')
  })

  it('arrives word by word, and shows the whole statement at once for reduced motion', () => {
    const { unmount } = render(<Approach />)
    expect(screen.getByTestId('approach-statement').innerHTML).toMatch(/opacity:\s*0/)
    unmount()

    const restore = mockReducedMotion(true)
    render(<Approach />)
    const statement = screen.getByTestId('approach-statement')
    expect(statement).toHaveTextContent('Most factories are built for delivery. Discovery decides whether they produce business outcomes.')
    expect(statement.innerHTML).not.toMatch(/opacity:\s*0/)
    restore()
  })

  it('offers the one-minute video as one closed line under the statement', () => {
    render(<Approach />)
    const cue = screen.getByTestId('approach-video-cue')
    const play = within(cue).getByRole('button', { name: `Play video: ${approachVideo.label} (1 minute 1 second)` })
    expect(cue).toHaveTextContent('What I learned from 100 companies')
    expect(follows(screen.getByTestId('approach-statement'), cue)).toBe(true)
    expect(screen.queryByTestId('approach-deliverable')).not.toBeInTheDocument()
    expect(play).toHaveAttribute('aria-expanded', 'false')
    expect(cue.querySelector('img')).toBeNull()
    expect(screen.queryByTestId('approach-video-player')).not.toBeInTheDocument()
  })

  it('shows a small photo of Michael over the three cards that jumps down to who he is', () => {
    renderOpen(<Approach />)
    const link = screen.getByRole('link', { name: 'About Michael Haase' })
    expect(link).toHaveAttribute('href', '#about')
    expect(link.querySelector('img')).toHaveAttribute('src', michael.photo)
    expect(follows(screen.getByTestId('approach-video-cue'), link)).toBe(true)
    expect(follows(link, screen.getByText('Three things change:'))).toBe(true)
  })

  it('ends on the three cards: the engagement timeline is gone', () => {
    renderOpen(<Approach />)
    expect(screen.queryByRole('list', { name: 'How an engagement runs' })).not.toBeInTheDocument()
    expect(screen.queryByText('3 to 18 months')).not.toBeInTheDocument()
    expect('engagement' in approach).toBe(false)
  })

  it('says what Michael builds in and how he works while closed, then leads into the three cards', () => {
    renderOpen(<Approach />)
    const promise = screen.getByText(
      /^I build great, fast discovery into yours\. I work with you for 3.18 months, alongside your leadership and product team\.$/
    )
    const leadIn = screen.getByText('Three things change:')
    expect(follows(promise, leadIn)).toBe(true)
    expect(follows(leadIn, screen.getAllByTestId('approach-deliverable')[0])).toBe(true)
    expect(screen.queryByText(/CPO|CTO|product partner|product leadership/)).not.toBeInTheDocument()
    expect(screen.queryByText('What I deliver')).not.toBeInTheDocument()
  })

  it('does not offer forward-deployed engineering or product management on the page itself', () => {
    const { container } = renderOpen(<Approach />)
    expect(container).not.toHaveTextContent(/forward-deployed/i)
    expect(container).not.toHaveTextContent(/product management/i)
  })

  it('gives each of the three cards its own drawing, in place of the small icon', () => {
    renderOpen(<Approach />)
    const cards = screen.getAllByTestId('approach-deliverable')
    const drawings = cards.map((card) => within(card).getByTestId('deliverable-art'))
    expect(drawings.map((drawing) => drawing.getAttribute('data-art'))).toEqual(['discovery', 'team', 'service'])
    // The drawings decorate; the words carry the meaning.
    for (const drawing of drawings) expect(drawing).toHaveAttribute('aria-hidden', 'true')
  })

  it('links the three cards into one sequence: an arrow from 1 to 2 and from 2 to 3', () => {
    renderOpen(<Approach />)
    const [first, second, third] = screen.getAllByTestId('approach-deliverable')
    expect(screen.getAllByTestId('approach-link')).toHaveLength(2)
    expect(within(first).getByTestId('approach-link')).toHaveAttribute('aria-hidden', 'true')
    expect(within(second).getByTestId('approach-link')).toHaveAttribute('aria-hidden', 'true')
    expect(within(third).queryByTestId('approach-link')).not.toBeInTheDocument()
  })

  it('shows every card and drawing, still, for reduced motion', () => {
    const restore = mockReducedMotion(true)
    renderOpen(<Approach />)
    const cards = screen.getAllByTestId('approach-deliverable')
    expect(cards).toHaveLength(3)
    for (const card of cards) {
      expect(within(card).getByTestId('deliverable-art')).toHaveAttribute('data-motion', 'static')
      expect(within(card).getByRole('button')).toBeInTheDocument()
    }
    // The arrows are simply there: nothing starts hidden and waits to pop in.
    const links = screen.getAllByTestId('approach-link')
    expect(links).toHaveLength(2)
    for (const link of links) expect((link.firstElementChild as HTMLElement).style.opacity).not.toBe('0')
    restore()
  })

  it('numbers the three cards 1 to 3, with no "Deliverable" label over each number', () => {
    renderOpen(<Approach />)
    const cards = screen.getAllByTestId('approach-deliverable')
    expect(cards).toHaveLength(3)
    cards.forEach((card, index) => {
      expect(card).toHaveTextContent(new RegExp(`^${index + 1}`))
      expect(card).not.toHaveTextContent(/Deliverable/)
    })
    expect(cards.map((card) => within(card).getByRole('heading', { level: 3 }).textContent)).toEqual([
      'Continuous discovery habits',
      'AI-assisted product team',
      'A service business model',
    ])
  })

  it('gives each card two lines: how it is today, and how it is after', () => {
    renderOpen(<Approach />)
    const lines = screen.getAllByTestId('approach-deliverable').map((card) =>
      within(card)
        .getAllByRole('term')
        .map((term) => [term.textContent, term.nextElementSibling?.textContent])
    )
    expect(lines).toEqual([
      [
        ['Today', 'The backlog decides what gets built.'],
        ['After', 'Everyone who builds talks to customers, and that decides.'],
      ],
      [
        ['Today', 'Engineers run the factory to ship faster.'],
        ['After', 'A full product team runs the factory as a product.'],
      ],
      [
        ['Today', "Every customer's wish goes into the same product."],
        ['After', 'A strong core, with services around it that customers pay for.'],
      ],
    ])
    // The old descriptions made the cards heavy; the detail is behind each card.
    expect(screen.queryByText(/I train your team in the processes/)).not.toBeInTheDocument()
    for (const card of approach.cards) expect('description' in card).toBe(false)
  })

  it('has no tools row: "Why now" names the tools', () => {
    renderOpen(<Approach />)
    expect(screen.queryByRole('list', { name: /tools/i })).not.toBeInTheDocument()
    expect(screen.queryByText(/Tools we work with/i)).not.toBeInTheDocument()
    expect(screen.queryByAltText('Lovable logo')).not.toBeInTheDocument()
    expect('toolsLabel' in approach).toBe(false)
  })

  it('no longer shows the rituals as a section of their own', () => {
    renderOpen(<Approach />)
    expect(screen.queryByRole('heading', { name: /How do you avoid shipping more features/i })).not.toBeInTheDocument()
    expect(screen.queryAllByTestId('team-os-product')).toHaveLength(0)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('makes each card itself the button, named by its title', () => {
    renderOpen(<Approach />)
    const cards = screen.getAllByTestId('approach-deliverable')
    const buttons = cards.map((card) => within(card).getByRole('button'))
    expect(buttons.map((button) => button.textContent)).toEqual(['Continuous discovery habits', 'AI-assisted product team', 'A service business model'])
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
    renderOpen(<Approach />)
    const hints = screen.getAllByTestId('approach-open-hint')
    expect(hints.map((hint) => hint.textContent)).toEqual(['9 habits of great teams', 'Team setup and tooling', 'New ‘forward deployed’ roles'])
    for (const hint of hints) {
      expect(hint.className).not.toMatch(/rounded-full|border-2/)
      expect(hint.querySelector('svg')).not.toBeNull()
    }
    expect(screen.queryByRole('button', { name: /See the nine rituals/ })).not.toBeInTheDocument()
    expect(screen.queryByText(/See the nine rituals/)).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continuous discovery habits' })).toHaveAccessibleDescription('9 habits of great teams')
  })

  it.each([
    ['Continuous discovery habits', 'How do you avoid shipping more features, faster, that nobody needed?'],
    ['AI-assisted product team', 'The team that runs the factory'],
    ['A service business model', 'The service model you can monetize'],
  ])('opens the right modal from "%s", and Escape closes it', async (card, title) => {
    const user = userEvent.setup()
    renderOpen(<Approach />)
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
      renderOpen(<Approach />)
      await user.click(screen.getByRole('button', { name: 'AI-assisted product team' }))
      return { user, dialog: screen.getByRole('dialog', { name: 'The team that runs the factory' }) }
    }

    it('says it is a full product team of builders, with their agents', async () => {
      const { dialog } = await open()
      expect(dialog).toHaveTextContent('Your factory needs a full product team. Everyone on it builds, with their own agents.')
      expect(dialog).toHaveTextContent('Everyone treats the factory as a product that gets better with every customer.')
      expect(within(dialog).getByTestId('team-centre')).toHaveTextContent('The factory, as a product')
    })

    it('shows five roles in two rings: three run the factory, two sit with customers', async () => {
      const { dialog } = await open()
      const roles = within(dialog).getAllByTestId('team-role')
      expect(roles.map((role) => role.querySelector('span span')?.textContent)).toEqual([
        'Product managers',
        'Designers',
        'Engineers',
        'Forward-deployed strategists',
        'Forward-deployed engineers',
      ])
      const inner = within(dialog).getByRole('group', { name: 'Runs the factory' })
      const outer = within(dialog).getByRole('group', { name: 'Sits with customers' })
      expect(within(inner).getAllByTestId('team-role')).toHaveLength(3)
      expect(within(outer).getAllByTestId('team-role')).toHaveLength(2)
      for (const role of roles) expect(role).toHaveTextContent(/\S/)
      expect(dialog).not.toHaveTextContent(/reports to|manager of|head of/i)
    })

    it('does not imply a team of three: plural roles, sized to the factory', async () => {
      const { dialog } = await open()
      for (const single of ['Product manager', 'UX designer', 'Engineer']) {
        expect(within(dialog).queryByText(single, { exact: true })).not.toBeInTheDocument()
      }
      expect(within(dialog).queryByTestId('team-persona')).not.toBeInTheDocument()
      expect(within(dialog).getByTestId('team-scale')).toHaveTextContent(
        'How many of each depends on your factory. I help you define the roles and build the team.'
      )
      expect(teamConstellation.rings.flatMap((ring) => ring.roles.map((role) => role.name)).every((name) => name.endsWith('s'))).toBe(true)
    })

    // Michael, 10 Dec 2026: the tools are part of the team deliverable, and he trains people in them.
    it('shows the tool chain under the hood: the tools I train people in, and any tool chain works', async () => {
      const { dialog } = await open()
      const toolchain = within(dialog).getByTestId('team-toolchain')
      expect(toolchain).toHaveTextContent('Under the hood')
      expect(toolchain).toHaveTextContent('I train your people in the tools I run my own work on.')
      expect(toolchain).toHaveTextContent("Each person earns an AI driver's licence.")
      expect(toolchain).toHaveTextContent('I work in any tool chain.')
      const tools = within(within(toolchain).getByRole('list', { name: 'The tools your team builds with' })).getAllByRole('listitem')
      expect(tools.length).toBeGreaterThanOrEqual(10)
      for (const name of ['Claude Code', 'Codex', 'Cursor', 'Lovable', 'GitHub']) {
        expect(within(toolchain).getByRole('img', { name: `${name} logo` })).toBeInTheDocument()
      }
      expect(dialog).not.toHaveTextContent(/\b(we|our|us)\b/i)
    })

    it('no longer repeats the rituals: those live in the discovery modal', async () => {
      const { dialog } = await open()
      expect(within(dialog).queryByTestId('team-ritual')).not.toBeInTheDocument()
      expect(dialog).not.toHaveTextContent(/What makes the team work|Customer Interviews|Weekly Priorities|Factory Retro|rituals/i)
      for (const key of ['ritualsHeading', 'ritualsIntro', 'ritualNumbers', 'personas']) {
        expect(key in teamConstellation, key).toBe(false)
      }
    })

    it('opens on the first role, with its ring lit and what it owns in the panel', async () => {
      const { dialog } = await open()
      const [pm] = within(dialog).getAllByTestId('team-role')
      expect(pm).toHaveAttribute('aria-pressed', 'true')
      const detail = within(dialog).getByTestId('team-detail')
      expect(within(detail).getByRole('heading', { level: 3 })).toHaveTextContent('Product managers')
      expect(detail).toHaveTextContent('Owns')
      expect(detail).toHaveTextContent('The problem worth solving')
      expect(within(detail).getByTestId('team-builder-badge')).toHaveTextContent('Builder, with agents')
      expect(within(dialog).getByTestId('team-constellation')).toHaveAttribute('data-active-ring', 'factory')
    })

    it('highlights a role on click, and lights the ring it belongs to', async () => {
      const { user, dialog } = await open()
      const roles = within(dialog).getAllByTestId('team-role')
      await user.click(roles[3])
      expect(roles[3]).toHaveAttribute('aria-pressed', 'true')
      expect(roles.filter((role) => role.getAttribute('aria-pressed') === 'true')).toHaveLength(1)
      const detail = within(dialog).getByTestId('team-detail')
      expect(within(detail).getByRole('heading', { level: 3 })).toHaveTextContent('Forward-deployed strategists')
      expect(detail).toHaveTextContent("They find each customer's real problem and agree what to build first.")
      expect(detail).toHaveTextContent('Sits with customers')
      expect(within(dialog).getByTestId('team-constellation')).toHaveAttribute('data-active-ring', 'customers')
      const lit = within(dialog).getAllByTestId('team-ring').filter((ring) => ring.getAttribute('data-lit') === 'true')
      expect(lit).toHaveLength(1)
      expect(lit[0]).toHaveAttribute('data-ring', 'customers')
    })

    it('answers to the pointer and to the keyboard too', async () => {
      const { user, dialog } = await open()
      const roles = within(dialog).getAllByTestId('team-role')
      const detail = within(dialog).getByTestId('team-detail')
      await user.hover(roles[2])
      expect(within(detail).getByRole('heading', { level: 3 })).toHaveTextContent('Engineers')
      expect(detail).toHaveTextContent('They build the harness, the gates and the agents that do the work.')
      roles[4].focus()
      expect(await within(detail).findByText('Forward-deployed engineers')).toBeInTheDocument()
      expect(detail).toHaveAttribute('aria-live', 'polite')
    })

    it('points at the service model for how the forward-deployed roles serve a customer, without repeating it', async () => {
      const { dialog } = await open()
      expect(dialog).toHaveTextContent('How the forward-deployed roles serve each customer is the service model, deliverable 3.')
      for (const line of serviceModel.roles.flatMap((role) => [role.purpose, ...role.does])) {
        expect(dialog).not.toHaveTextContent(line)
      }
    })
  })

  describe('service model modal', () => {
    const open = async () => {
      const user = userEvent.setup()
      renderOpen(<Approach />)
      await user.click(screen.getByRole('button', { name: 'A service business model' }))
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
      renderOpen(<Approach />)
      const trigger = screen.getByRole('button', { name: 'Continuous discovery habits' })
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
      renderOpen(<Approach />)
      screen.getByRole('button', { name: 'Continuous discovery habits' }).focus()
      await user.keyboard('{Enter}')
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('shows the intro, all nine rituals and the closing line', async () => {
      const { dialog } = await open()
      expect(within(dialog).getByText(/software factory turns into a feature factory/i)).toBeInTheDocument()
      expect(within(dialog).getByText(/All of this is facilitated by AI, and largely done asynchronously via interactive docs\./)).toBeInTheDocument()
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
