import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@/test/test-utils'
import { Examples } from './Examples'

describe('Examples', () => {
  it('renders the section heading', () => {
    render(<Examples />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('What you gain')
  })

  it('says the deal under the heading: two business outcomes, paid on reaching them', () => {
    render(<Examples />)
    const deal = screen.getByText(
      'Work with me and I help you reach two business outcomes. I aim to get paid only when you reach them.'
    )
    const heading = screen.getByRole('heading', { level: 2 })
    const firstBox = within(screen.getByRole('list', { name: 'What you gain' })).getAllByRole('listitem')[0]
    expect(heading.compareDocumentPosition(deal) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(deal.compareDocumentPosition(firstBox) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('no longer shows how an engagement runs: that moved up to "What I deliver"', () => {
    render(<Examples />)
    expect(screen.queryByRole('list', { name: 'How an engagement runs' })).not.toBeInTheDocument()
  })

  it('shows exactly two boxes, one per outcome', () => {
    render(<Examples />)
    const boxes = within(screen.getByRole('list', { name: 'What you gain' })).getAllByRole('listitem')
    expect(boxes.map((item) => item.querySelector('p')?.textContent)).toEqual(['Defend the core', 'A new revenue line'])
    expect(boxes).toHaveLength(2)
  })

  it('no longer carries the ADP research or Lovable', () => {
    render(<Examples />)
    expect(screen.queryByText(/ADP Research/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Lovable/i)).not.toBeInTheDocument()
  })
})
