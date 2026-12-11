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

  it('shows each outcome as a big drawing with a big numeral, the drawing first', () => {
    render(<Examples />)
    const boxes = within(screen.getByRole('list', { name: 'What you gain' })).getAllByRole('listitem')
    expect(boxes.map((item) => within(item).getByTestId('outcome-art').getAttribute('data-art'))).toEqual(['defend', 'revenue'])
    expect(boxes.map((item) => within(item).getByTestId('outcome-numeral').textContent)).toEqual(['1', '2'])
    boxes.forEach((item) => {
      // The list already counts the two, so the numeral is for the eye only.
      expect(within(item).getByTestId('outcome-numeral')).toHaveAttribute('aria-hidden', 'true')
      const art = within(item).getByTestId('outcome-art')
      const title = item.querySelector('p')!
      expect(art.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })
  })

  it('keeps both descriptions, word for word', () => {
    render(<Examples />)
    expect(screen.getByText('Stay ahead as AI-native competitors build faster and closer to customers.')).toBeInTheDocument()
    expect(screen.getByText('A services business on top of your factory that pays for itself.')).toBeInTheDocument()
  })

  // Michael, 11 Dec 2026: the video goes above the two posters, with a title for an enterprise reader.
  it('offers Michael\'s own video above the two outcomes, closed until tapped', () => {
    render(<Examples />)
    const play = screen.getByRole('button', { name: 'Play video: The enterprise factory, done right' })
    const boxes = screen.getByRole('list', { name: 'What you gain' })
    expect(play.compareDocumentPosition(boxes) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(play).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByTestId('video-box-still')).toHaveAttribute('src', '/videos/ttb-the-outcomes-poster.jpg')
    expect(screen.getByText('2:00 · Michael Haase')).toBeInTheDocument()
    // It never plays on its own: no player until the visitor taps.
    expect(screen.queryByTestId('video-box-player')).not.toBeInTheDocument()
  })

  it('no longer carries the ADP research or Lovable', () => {
    render(<Examples />)
    expect(screen.queryByText(/ADP Research/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Lovable/i)).not.toBeInTheDocument()
  })
})
