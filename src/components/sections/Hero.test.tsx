import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the main headline', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('From software factory to outcome factory.')
  })

  it('splits the engineering problem from the product problem', () => {
    render(<Hero />)
    expect(screen.getByText(/Making it produce outcomes is a product problem/i)).toBeInTheDocument()
  })

  it('underlines the promise in the headline', () => {
    render(<Hero />)
    const accent = screen.getByText('outcome factory.')
    expect(accent).toHaveClass('heading-accent')
    expect(screen.getByRole('heading', { level: 1 })).toContainElement(accent)
  })

  it('says who builds the factory and what we add, in one short paragraph', () => {
    render(<Hero />)
    expect(
      screen.getByText(
        'Your engineers can build the software factory. We make sure it builds the right things and turns into a business.'
      )
    ).toBeInTheDocument()
  })

  it('names the product partner once, in the eyebrow', () => {
    render(<Hero />)
    expect(screen.getAllByText(/product partner/i)).toHaveLength(1)
  })

  it('draws the headline as a line of software turning into outcomes', () => {
    render(<Hero />)
    expect(screen.getByTestId('outcome-line')).toHaveTextContent('SoftwareOutcomes')
  })

  it('links the primary CTA to the hej-michael booking page', () => {
    render(<Hero />)
    const link = screen.getByRole('link', { name: /Talk to Michael/i })
    expect(link).toHaveAttribute('href', 'https://hej-michael.lovable.app')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('links to the approach section', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /See how we work/i })).toHaveAttribute('href', '#approach')
  })

  it('shows Lovable as one tool in the row, without singling it out', () => {
    render(<Hero />)
    const items = screen.getByRole('list', { name: /AI tools software factories are built on/i }).querySelectorAll('li')
    expect(items).toHaveLength(6)
    expect(items[0]).not.toHaveTextContent('Lovable')
    expect(screen.getByAltText('Lovable logo')).toHaveAttribute('src', '/logos/lovable-icon.svg')
    expect(screen.queryByText(/Lovable at the enterprise/i)).not.toBeInTheDocument()
  })

  it('names who leads the work, under the buttons', () => {
    render(<Hero />)
    expect(screen.getByText(/Led by Michael Haase, founder of Time To Build/)).toBeInTheDocument()
    // Michael left Lovable on 1 Dec 2026: the hero must not carry the old title.
    expect(screen.queryByText(/Country Head/i)).not.toBeInTheDocument()
  })

  it('keeps "feature factory" out of the headline', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).not.toHaveTextContent(/feature factory/i)
  })
})
