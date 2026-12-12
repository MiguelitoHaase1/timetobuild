import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { Factory as SoftwareFactory } from '@/lab/Factory'
import { factoryDetailed } from '@/content'

const openDetailed = async () => {
  const user = userEvent.setup()
  render(<SoftwareFactory />)
  await user.click(screen.getByRole('button', { name: 'How software factories are built' }))
  return { user, modal: screen.getByTestId('factory-detailed-modal') }
}

describe('SoftwareFactory: the detailed view', () => {
  it('shows the simple drawing by default, with a button to see the detailed one', () => {
    render(<SoftwareFactory />)
    expect(screen.getAllByTestId('factory-zone')).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'How software factories are built' })).toHaveAttribute('aria-haspopup', 'dialog')
    expect(screen.queryByTestId('factory-detailed-modal')).not.toBeInTheDocument()
    expect(screen.queryByTestId('detailed-station')).not.toBeInTheDocument()
    expect(screen.queryByText('Control room')).not.toBeInTheDocument()
  })

  it('opens the original drawing in a dialog: six stations, three gates, three foundations, six levers', async () => {
    const { modal } = await openDetailed()
    expect(screen.getByRole('dialog', { name: 'The software factory' })).toBe(modal)
    const drawing = within(modal)

    const stations = drawing.getAllByTestId('detailed-station')
    expect(stations.map((station) => within(station).getByRole('heading', { level: 4 }).textContent)).toEqual([
      'Intake',
      'Spec',
      'Build',
      'Verify',
      'Ship',
      'Operate',
    ])
    expect(drawing.getAllByTestId('detailed-gate').map((gate) => gate.textContent)).toEqual([
      'GATE: a person approves the spec',
      'GATE: cannot be skipped',
      'GATE: a person, by risk tier',
    ])
    expect(drawing.getAllByTestId('detailed-foundation').map((item) => within(item).getByText(/./, { selector: 'b' }).textContent)).toEqual([
      'Factory memory',
      'Governance',
      'Instruments',
    ])
    expect(drawing.getByRole('heading', { level: 3, name: 'Six levers that make it fly' })).toBeInTheDocument()
    expect(drawing.getAllByTestId('detailed-lever')).toHaveLength(6)
    for (const lever of factoryDetailed.levers) expect(drawing.getByText(lever.name)).toBeInTheDocument()
    expect(drawing.getByText('Control room')).toBeInTheDocument()
    expect(drawing.getByText(factoryDetailed.lede)).toBeInTheDocument()
  })

  it('closes on Escape and gives focus back to the button', async () => {
    const { user } = await openDetailed()
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(screen.queryByTestId('factory-detailed-modal')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'How software factories are built' })).toHaveFocus()
  })

  it('opens governance from the Operate station as a small info button, and comes back to the drawing', async () => {
    const { user, modal } = await openDetailed()
    const operate = within(modal).getAllByTestId('detailed-station')[5]
    expect(within(modal).queryByText(/Depends on the software/)).not.toBeInTheDocument()
    expect(within(modal).getAllByRole('button', { name: 'How governance works' })).toHaveLength(1)

    await user.click(within(operate).getByRole('button', { name: 'How governance works' }))
    // One dialog at a time: governance replaces the drawing.
    expect(screen.getAllByRole('dialog')).toHaveLength(1)
    expect(screen.getByTestId('operate-modal')).toBeInTheDocument()
    expect(screen.getByTestId('operate-matrix')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByTestId('operate-modal')).not.toBeInTheDocument()
    expect(screen.getByTestId('factory-detailed-modal')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'How software factories are built' })).toHaveFocus()
  })

  it('still closes governance outright when it was opened from the simple drawing', async () => {
    const user = userEvent.setup()
    render(<SoftwareFactory />)
    await user.click(screen.getByRole('button', { name: 'How governance works' }))
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
