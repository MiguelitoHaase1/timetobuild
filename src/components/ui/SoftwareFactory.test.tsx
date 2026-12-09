import { describe, it, expect } from 'vitest'
import { userEvent } from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { SoftwareFactory } from './SoftwareFactory'
import { softwareFactory } from '@/content'

describe('SoftwareFactory', () => {
  it('is a figure with a one-sentence label', () => {
    render(<SoftwareFactory />)
    const figure = screen.getByRole('figure', { name: softwareFactory.label })
    expect(figure).toBeInTheDocument()
    expect(softwareFactory.label).toMatch(/^The software factory: .+\.$/)
  })

  it('carries the title and the lede of the original drawing', () => {
    render(<SoftwareFactory />)
    expect(screen.getByRole('heading', { level: 3, name: 'The software factory' })).toBeInTheDocument()
    expect(screen.getByText(/An AI coding tool with skills and hooks is one workstation/)).toBeInTheDocument()
  })

  it('renders six stations, in order', () => {
    render(<SoftwareFactory />)
    const stations = screen.getAllByTestId('factory-station')
    expect(stations).toHaveLength(6)
    expect(stations.map((station) => within(station).getByRole('heading', { level: 4 }).textContent)).toEqual([
      'Intake',
      'Spec',
      'Build',
      'Verify',
      'Ship',
      'Operate',
    ])
    expect(stations.map((station) => station.textContent?.slice(0, 2))).toEqual(['01', '02', '03', '04', '05', '06'])
  })

  it('gives every station its Claude Code parts', () => {
    render(<SoftwareFactory />)
    const [intake, , build] = screen.getAllByTestId('factory-station')
    expect(intake).toHaveTextContent('MCP connectors')
    expect(intake).toHaveTextContent('/discover skill')
    expect(build).toHaveTextContent('claude -p / Agent SDK')
  })

  it('renders three gates, after Spec, Verify and Ship', () => {
    render(<SoftwareFactory />)
    const gates = screen.getAllByTestId('factory-gate')
    expect(gates.map((gate) => gate.textContent)).toEqual([
      'GATE: a person approves the spec',
      'GATE: cannot be skipped',
      'GATE: a person, by risk tier',
    ])
    const gated = screen
      .getAllByTestId('factory-station')
      .filter((station) => within(station).queryByTestId('factory-gate'))
      .map((station) => within(station).getByRole('heading', { level: 4 }).textContent)
    expect(gated).toEqual(['Spec', 'Verify', 'Ship'])
  })

  it('puts Discovery over stations 01–02 and Delivery over 03–05', () => {
    render(<SoftwareFactory />)
    expect(softwareFactory.stations.map((station) => station.phase)).toEqual([
      'discovery',
      'discovery',
      'delivery',
      'delivery',
      'delivery',
      undefined,
    ])
    expect(screen.getByText('Decide what is worth building')).toBeInTheDocument()
    expect(screen.getByText('Build it right, ship it safely')).toBeInTheDocument()
  })

  it('shows the control room with its five chips', () => {
    render(<SoftwareFactory />)
    const chips = within(screen.getByRole('list', { name: 'Control room' })).getAllByRole('listitem')
    expect(chips.map((chip) => chip.textContent)).toEqual([
      'Work queue',
      'Dispatcher',
      'Parallel sandboxes',
      'WIP limit',
      'Token budget',
    ])
  })

  it('shows the loop, the three foundations and the six levers', () => {
    render(<SoftwareFactory />)
    expect(screen.getByText('The loop: production becomes new work orders')).toBeInTheDocument()
    expect(screen.getAllByTestId('factory-foundation').map((item) => item.querySelector('b')?.textContent)).toEqual([
      'Factory memory',
      'Governance',
      'Instruments',
    ])
    expect(screen.getByRole('heading', { level: 4, name: 'Six levers that make it fly' })).toBeInTheDocument()
    expect(screen.getAllByTestId('factory-lever')).toHaveLength(6)
  })

  it('uses the site coral as its accent, not the red of the original', () => {
    const { container } = render(<SoftwareFactory />)
    expect(container.innerHTML).not.toMatch(/e4002b/i)
    expect(screen.getAllByTestId('factory-gate')[0]).toHaveClass('bg-coral')
  })

  describe('Operate modal', () => {
    const open = async () => {
      const user = userEvent.setup()
      render(<SoftwareFactory />)
      const trigger = screen.getByRole('button', { name: /Depends on the software/ })
      await user.click(trigger)
      return { user, trigger, dialog: screen.getByRole('dialog') }
    }
    const detail = () => screen.getByTestId('operate-detail')

    it('makes Operate, and only Operate, a button', () => {
      render(<SoftwareFactory />)
      const buttons = within(screen.getByRole('figure')).getAllByRole('button')
      expect(buttons).toHaveLength(1)
      const stations = screen.getAllByTestId('factory-station')
      expect(stations[5]).toContainElement(buttons[0])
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
      screen.getByRole('button', { name: /Depends on the software/ }).focus()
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
