import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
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
    const firstBox = screen.getAllByRole('listitem')[0]
    expect(heading.compareDocumentPosition(deal) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(deal.compareDocumentPosition(firstBox) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('says how long engagements run', () => {
    render(<Examples />)
    expect(screen.getByText(/3 to 18 months/i)).toHaveTextContent('I leave behind a team that runs without me, then step back into coaching.')
  })

  it('shows the outcomes first, then how an engagement runs', () => {
    render(<Examples />)
    const lastBox = screen.getAllByRole('listitem')[1]
    const engagement = screen.getByText(/3 to 18 months/i)
    expect(lastBox.compareDocumentPosition(engagement) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('shows exactly two boxes, one per outcome', () => {
    render(<Examples />)
    const steps = screen.getAllByRole('listitem').map((item) => item.querySelector('p')?.textContent)
    expect(steps).toEqual(['Defend the core', 'A new revenue line'])
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('no longer carries the ADP research or Lovable', () => {
    render(<Examples />)
    expect(screen.queryByText(/ADP Research/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Lovable/i)).not.toBeInTheDocument()
  })
})
