import { describe, it, expect } from 'vitest'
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
})
