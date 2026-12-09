import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@/test/test-utils'
import { Examples } from './Examples'

describe('Examples', () => {
  it('renders the section heading', () => {
    render(<Examples />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Two outcomes')
  })

  it('says the deal under the heading: two business outcomes, paid on reaching them', () => {
    render(<Examples />)
    const deal = screen.getByText(
      'Work with me and I help you reach two business outcomes. I aim to get paid only when you reach them.'
    )
    const heading = screen.getByRole('heading', { level: 2 })
    const firstBox = within(screen.getByRole('list', { name: 'Two outcomes' })).getAllByRole('listitem')[0]
    expect(heading.compareDocumentPosition(deal) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(deal.compareDocumentPosition(firstBox) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('draws how an engagement runs as three steps on a line', () => {
    render(<Examples />)
    const steps = within(screen.getByRole('list', { name: 'How an engagement runs' })).getAllByRole('listitem')
    expect(steps.map((step) => step.textContent)).toEqual([
      '3 to 18 monthsI work alongside your team.',
      'HandoverI leave behind a team that runs without me.',
      'CoachingI step back and coach.',
    ])
  })

  it('shows the outcomes first, then how an engagement runs', () => {
    render(<Examples />)
    const lastBox = within(screen.getByRole('list', { name: 'Two outcomes' })).getAllByRole('listitem')[1]
    const engagement = screen.getByRole('list', { name: 'How an engagement runs' })
    expect(lastBox.compareDocumentPosition(engagement) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('shows exactly two boxes, one per outcome', () => {
    render(<Examples />)
    const boxes = within(screen.getByRole('list', { name: 'Two outcomes' })).getAllByRole('listitem')
    expect(boxes.map((item) => item.querySelector('p')?.textContent)).toEqual(['Defend the core', 'A new revenue line'])
    expect(boxes).toHaveLength(2)
  })

  it('no longer carries the ADP research or Lovable', () => {
    render(<Examples />)
    expect(screen.queryByText(/ADP Research/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Lovable/i)).not.toBeInTheDocument()
  })
})
