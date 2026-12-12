import { describe, it, expect } from 'vitest'
import { render, renderOpen, screen, within } from '@/test/test-utils'
import { Examples } from './Examples'
import { outcomesVideo } from '@/content'

describe('Examples', () => {
  it('renders the section heading', () => {
    render(<Examples />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('You defend the core and gain a new revenue line.')
  })

  it('says the deal under the heading: two business outcomes, paid on reaching them', () => {
    renderOpen(<Examples />)
    const deal = screen.getByText(
      'I help you reach both outcomes. I aim to get paid only when you reach them.'
    )
    const heading = screen.getByRole('heading', { level: 2 })
    const firstBox = within(screen.getByRole('list', { name: 'What you gain' })).getAllByRole('listitem')[0]
    expect(heading.compareDocumentPosition(deal) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(deal.compareDocumentPosition(firstBox) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('no longer shows how an engagement runs: that moved up to the approach section', () => {
    renderOpen(<Examples />)
    expect(screen.queryByRole('list', { name: 'How an engagement runs' })).not.toBeInTheDocument()
  })

  it('shows exactly two boxes, one per outcome', () => {
    renderOpen(<Examples />)
    const boxes = within(screen.getByRole('list', { name: 'What you gain' })).getAllByRole('listitem')
    expect(boxes.map((item) => item.querySelector('p')?.textContent)).toEqual(['Defend the core', 'A new revenue line'])
    expect(boxes).toHaveLength(2)
  })

  it('shows each outcome as a big drawing with a big numeral, the drawing first', () => {
    renderOpen(<Examples />)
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
    renderOpen(<Examples />)
    expect(screen.getByText('Stay ahead as AI-native competitors build faster and closer to customers.')).toBeInTheDocument()
    expect(screen.getByText('A services business on top of your factory that pays for itself.')).toBeInTheDocument()
  })

  // Michael, 11 Dec 2026: the video goes above the two posters, as one line with no thumbnail.
  it('offers Michael\'s own video above the two outcomes, closed until tapped', () => {
    renderOpen(<Examples />)
    const cue = screen.getByTestId('impact-video-cue')
    const play = within(cue).getByRole('button', { name: `Play video: ${outcomesVideo.label} (1 minute 50 seconds)` })
    const boxes = screen.getByRole('list', { name: 'What you gain' })
    expect(play.compareDocumentPosition(boxes) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(play).toHaveAttribute('aria-expanded', 'false')
    expect(cue.querySelector('img')).toBeNull()
    // It never plays on its own: no player until the visitor taps.
    expect(screen.queryByTestId('impact-video-player')).not.toBeInTheDocument()
  })

  it('no longer carries the ADP research or Lovable', () => {
    renderOpen(<Examples />)
    expect(screen.queryByText(/ADP Research/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Lovable/i)).not.toBeInTheDocument()
  })
})
