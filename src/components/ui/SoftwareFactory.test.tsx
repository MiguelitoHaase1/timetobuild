import { describe, it, expect } from 'vitest'
import { userEvent } from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { SoftwareFactory } from './SoftwareFactory'
import { softwareFactory } from '@/content'

describe('SoftwareFactory', () => {
  it('is a figure with a one-sentence label', () => {
    render(<SoftwareFactory />)
    expect(screen.getByRole('figure', { name: softwareFactory.label })).toBeInTheDocument()
    expect(softwareFactory.label).toMatch(/^The software factory: six stations in three zones, .+\.$/)
  })

  it('shows three zones, left to right: Discovery, Delivery, Govern', () => {
    render(<SoftwareFactory />)
    const zones = screen.getAllByTestId('factory-zone')
    expect(zones.map((zone) => within(zone).getByRole('heading', { level: 4 }).textContent)).toEqual([
      'Discovery',
      'Delivery',
      'Govern',
    ])
    expect(zones.map((zone) => zone.dataset.zone)).toEqual(['discovery', 'delivery', 'govern'])
  })

  it('still names the six stations, in order, each under its zone', () => {
    render(<SoftwareFactory />)
    const stations = screen.getAllByTestId('factory-station')
    expect(stations.map((station) => station.textContent)).toEqual([
      '01Intake',
      '02Spec',
      '03Build',
      '04Verify',
      '05Ship',
      '06Operate',
    ])
    const names = (zone: string) =>
      within(screen.getByRole('region', { name: zone }))
        .getAllByTestId('factory-station')
        .map((station) => station.textContent?.slice(2))
    expect(names('Discovery')).toEqual(['Intake', 'Spec'])
    expect(names('Delivery')).toEqual(['Build', 'Verify', 'Ship'])
    expect(names('Govern')).toEqual(['Operate'])
  })

  it('makes Discovery, and only Discovery, the loud zone', () => {
    render(<SoftwareFactory />)
    const [discovery, delivery, govern] = screen.getAllByTestId('factory-zone')
    expect(discovery.dataset.emphasis).toBe('true')
    expect(delivery.dataset.emphasis).toBeUndefined()
    expect(govern.dataset.emphasis).toBeUndefined()
    expect(discovery.querySelector('.bg-coral')).not.toBeNull()
    expect(delivery.querySelector('.bg-coral')).toBeNull()
    expect(govern.querySelector('.bg-coral')).toBeNull()
  })

  it('calls Discovery the most neglected part, inside the Discovery zone', () => {
    render(<SoftwareFactory />)
    const callout = screen.getByTestId('factory-callout')
    expect(callout).toHaveTextContent('The most neglected part of the factory')
    expect(screen.getByRole('region', { name: 'Discovery' })).toContainElement(callout)
  })

  it('keeps the glow still for visitors who ask for less motion', () => {
    const { container } = render(<SoftwareFactory />)
    expect(container.querySelector('.motion-safe\\:animate-pulse')).not.toBeNull()
    expect(container.innerHTML).not.toMatch(/(?<!motion-safe:)animate-/)
  })

  it('keeps the loop as one line', () => {
    render(<SoftwareFactory />)
    expect(screen.getByTestId('factory-loop')).toHaveTextContent('Production becomes new work')
  })

  it('says it all in under 30 words', () => {
    render(<SoftwareFactory />)
    const words = (screen.getByRole('figure').textContent ?? '').match(/[A-Za-z]+/g) ?? []
    // The lone "i" of each info button is a glyph, not a word.
    expect(words.filter((word) => word !== 'i').length).toBeLessThan(30)
  })

  it('has dropped the detail: no control room, parts, legend, gates, foundations or levers', () => {
    const { container } = render(<SoftwareFactory />)
    expect(container).not.toHaveTextContent(/Control room|MCP connectors|Claude Code|GATE|Factory memory|levers|Legend/i)
    for (const key of ['lede', 'legend', 'controlRoom', 'foundations', 'levers', 'phases', 'stations']) {
      expect(key in softwareFactory, key).toBe(false)
    }
  })

  it('has exactly three buttons: the info buttons on Discovery and Govern, and the detailed view', () => {
    render(<SoftwareFactory />)
    const buttons = within(screen.getByRole('figure')).getAllByRole('button')
    expect(buttons.map((button) => button.getAttribute('aria-label') ?? button.textContent)).toEqual([
      'The nine discovery rituals',
      'How governance works',
      'See the detailed view',
    ])
    expect(within(screen.getByRole('region', { name: 'Delivery' })).queryByRole('button')).not.toBeInTheDocument()
  })

  it('opens the nine rituals from the Discovery info button, and Escape closes them', async () => {
    const user = userEvent.setup()
    render(<SoftwareFactory />)
    const trigger = screen.getByRole('button', { name: 'The nine discovery rituals' })
    await user.click(trigger)
    const dialog = screen.getByRole('dialog', { name: /How do you avoid shipping more features/ })
    expect(within(dialog).getAllByTestId('team-os-product')).toHaveLength(9)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  describe('governance modal', () => {
    const open = async () => {
      const user = userEvent.setup()
      render(<SoftwareFactory />)
      const trigger = screen.getByRole('button', { name: 'How governance works' })
      await user.click(trigger)
      return { user, trigger, dialog: screen.getByRole('dialog') }
    }
    const detail = () => screen.getByTestId('operate-detail')

    it('puts a small info button beside the Govern label, in place of the old chip', () => {
      render(<SoftwareFactory />)
      const govern = screen.getByRole('region', { name: 'Govern' })
      const button = within(govern).getByRole('button', { name: 'How governance works' })
      expect(button).toHaveAttribute('aria-haspopup', 'dialog')
      expect(button.parentElement).toContainElement(within(govern).getByRole('heading', { level: 4, name: 'Govern' }))
      expect(screen.queryByText(/Depends on the software/)).not.toBeInTheDocument()
      expect(screen.queryByTestId('factory-operate-trigger')).not.toBeInTheDocument()
      expect(JSON.stringify(softwareFactory)).not.toMatch(/Depends on the software/)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('opens a labelled modal on the body and moves focus into it', async () => {
      const { dialog } = await open()
      expect(dialog).toHaveAttribute('aria-modal', 'true')
      expect(dialog).toHaveAccessibleName(softwareFactory.operate.title)
      expect(dialog.parentElement).toBe(document.body)
      expect(dialog).toContainElement(document.activeElement as HTMLElement)
      expect(document.body.style.overflow).toBe('hidden')
      expect(within(dialog).getByText(softwareFactory.operate.intro)).toBeInTheDocument()
    })

    it('opens from the keyboard', async () => {
      const user = userEvent.setup()
      render(<SoftwareFactory />)
      screen.getByRole('button', { name: 'How governance works' }).focus()
      await user.keyboard('{Enter}')
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('closes on Escape, unlocks scroll and returns focus to the Operate button', async () => {
      const { user, trigger } = await open()
      await user.keyboard('{Escape}')
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(trigger).toHaveFocus()
      expect(document.body.style.overflow).not.toBe('hidden')
    })

    it('closes on the backdrop and on the Close button', async () => {
      const { user, trigger } = await open()
      await user.click(screen.getByTestId('operate-backdrop'))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      await user.click(trigger)
      await user.click(screen.getByRole('button', { name: 'Close' }))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('keeps Tab inside the modal', async () => {
      const { user, dialog } = await open()
      const buttons = within(dialog).getAllByRole('button')
      buttons[buttons.length - 1].focus()
      await user.tab()
      expect(buttons[0]).toHaveFocus()
      await user.tab({ shift: true })
      expect(buttons[buttons.length - 1]).toHaveFocus()
    })

    it('shows five numbered tiers and the 3×3 matrix', async () => {
      const { dialog } = await open()
      const pills = within(within(dialog).getByRole('group', { name: 'Tiers' })).getAllByRole('button')
      expect(pills.map((pill) => pill.textContent)).toEqual([
        '0Sunset / merge',
        '1Self-govern',
        '2Supported',
        '3Governed',
        '4IT takes over',
      ])
      expect(screen.getAllByTestId('operate-cell').map((cell) => cell.textContent)).toEqual([
        'Supported', 'Governed', 'IT takes over',
        'Self-govern', 'Supported', 'Governed',
        'Self-govern', 'Self-govern', 'Supported',
      ])
    })

    it('starts on Self-govern', async () => {
      await open()
      expect(within(detail()).getByRole('heading', { name: 'Self-govern' })).toBeInTheDocument()
      expect(detail()).toHaveTextContent('Personal or team use')
      expect(detail()).toHaveTextContent('Secure')
      expect(detail()).toHaveTextContent('Release')
      expect(detail()).toHaveTextContent('Support')
      expect(detail()).toHaveTextContent(softwareFactory.operate.tiers.self.release)
      const on = screen.getAllByTestId('operate-cell').filter((cell) => cell.dataset.on === 'true')
      expect(on.map((cell) => cell.textContent)).toEqual(['Self-govern', 'Self-govern', 'Self-govern'])
    })

    it('updates the detail panel when a cell is clicked', async () => {
      const { user } = await open()
      await user.click(screen.getByRole('button', { name: 'Mission criticality: High, Reach: High. IT takes over' }))
      expect(within(detail()).getByRole('heading', { name: 'IT takes over' })).toBeInTheDocument()
      expect(detail()).toHaveTextContent(softwareFactory.operate.tiers.it.support)
      expect(detail()).not.toHaveTextContent('Personal or team use')
      const on = screen.getAllByTestId('operate-cell').filter((cell) => cell.dataset.on === 'true')
      expect(on).toHaveLength(1)
    })

    it('updates the detail panel and the matrix when a pill is clicked', async () => {
      const { user, dialog } = await open()
      const pills = within(dialog).getByRole('group', { name: 'Tiers' })
      await user.click(within(pills).getByRole('button', { name: /Governed/ }))
      expect(within(detail()).getByRole('heading', { name: 'Governed' })).toBeInTheDocument()
      expect(within(pills).getByRole('button', { name: /Governed/ })).toHaveAttribute('aria-pressed', 'true')
      expect(within(pills).getByRole('button', { name: /Self-govern/ })).toHaveAttribute('aria-pressed', 'false')
      const on = screen.getAllByTestId('operate-cell').filter((cell) => cell.dataset.on === 'true')
      expect(on.map((cell) => cell.textContent)).toEqual(['Governed', 'Governed'])
    })

    it('dims every cell on Sunset / merge', async () => {
      const { user, dialog } = await open()
      const cells = screen.getAllByTestId('operate-cell')
      expect(cells.some((cell) => cell.dataset.dim === 'true')).toBe(false)
      await user.click(within(dialog).getByRole('button', { name: /Sunset \/ merge/ }))
      expect(cells.every((cell) => cell.dataset.dim === 'true')).toBe(true)
      expect(cells.some((cell) => cell.dataset.on === 'true')).toBe(false)
      expect(within(detail()).getByRole('heading', { name: 'Sunset / merge' })).toBeInTheDocument()
    })

    it('keeps the copy tool-neutral', () => {
      expect(JSON.stringify(softwareFactory.operate)).not.toMatch(/lovable|enterprise/i)
    })
  })
})
