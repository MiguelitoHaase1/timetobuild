import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@/test/test-utils'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the main headline', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('From software factory to outcome factory.')
  })

  it('says what is solved and what is not', () => {
    render(<Hero />)
    expect(
      screen.getByText(
        'Building the factory is a solved problem. Making it produce business outcomes is the unsolved one.'
      )
    ).toBeInTheDocument()
  })

  it('does not set engineering against product', () => {
    const { container } = render(<Hero />)
    expect(container).not.toHaveTextContent(/engineer/i)
    expect(container).not.toHaveTextContent(/product problem/i)
    expect(container).not.toHaveTextContent(/product partner/i)
  })

  it('underlines the promise in the headline', () => {
    render(<Hero />)
    const accent = screen.getByText('outcome factory.')
    expect(accent).toHaveClass('heading-accent')
    expect(screen.getByRole('heading', { level: 1 })).toContainElement(accent)
  })

  it('says anyone can build the factory and what Michael adds, in one short paragraph', () => {
    render(<Hero />)
    expect(
      screen.getByText(
        'Anyone can build a software factory. I make sure yours builds the right things and turns them into business value.'
      )
    ).toBeInTheDocument()
  })

  it('draws the headline as a moving picture: factory, discovery, outcomes', () => {
    render(<Hero />)
    const picture = screen.getByRole('img', {
      name: 'Code rolls out of the software factory, passes through discovery with customers, and comes out as happy customers, hit targets and growth.',
    })
    expect(picture).toHaveAttribute('data-testid', 'outcome-conveyor')
    // Between the heading and the paragraph.
    const heading = screen.getByRole('heading', { level: 1 })
    const paragraph = screen.getByText(/Anyone can build a software factory/)
    expect(heading.compareDocumentPosition(picture) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(picture.compareDocumentPosition(paragraph) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('has dropped the old squares-to-dots line and its labels', () => {
    const { container } = render(<Hero />)
    expect(screen.queryByTestId('outcome-line')).not.toBeInTheDocument()
    expect(container.querySelector('.outcome-item')).toBeNull()
    expect(screen.queryByText('Software')).not.toBeInTheDocument()
    expect(screen.queryByText('Outcomes')).not.toBeInTheDocument()
  })

  it('links the primary CTA to the hej-michael booking page', () => {
    render(<Hero />)
    const link = screen.getByRole('link', { name: /Talk to Michael/i })
    expect(link).toHaveAttribute('href', 'https://hej-michael.lovable.app')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('has one button only: no "See how I work"', () => {
    render(<Hero />)
    expect(screen.queryByText(/See how I work/i)).not.toBeInTheDocument()
    expect(document.querySelector('a[href="#approach"]')).toBeNull()
    expect(document.querySelectorAll('.btn-primary, .btn-secondary')).toHaveLength(1)
  })

  it('puts Talk to Michael right next to his avatar, with the one-person line under them', () => {
    render(<Hero />)
    const unit = screen.getByTestId('hero-cta')
    const avatar = within(unit).getByAltText('Michael Haase')
    const link = within(unit).getByRole('link', { name: 'Talk to Michael' })
    expect(avatar).toHaveAttribute('src', '/michael-haase-headshot.jpg')
    expect(avatar.nextElementSibling).toBe(link)
    expect(unit.nextElementSibling).toHaveTextContent("I'm Michael Haase. I built Time To Build and I run it myself, with my AI agents.")
  })

  it('shows Lovable as one tool in the row, without singling it out', () => {
    render(<Hero />)
    const items = screen.getByRole('list', { name: /AI tools software factories are built on/i }).querySelectorAll('li')
    expect(items).toHaveLength(6)
    expect(items[0]).not.toHaveTextContent('Lovable')
    expect(screen.getByAltText('Lovable logo')).toHaveAttribute('src', '/logos/lovable-icon.svg')
    expect(screen.queryByText(/Lovable at the enterprise/i)).not.toBeInTheDocument()
  })

  it('shows the six coding tools, Antigravity and GitHub Copilot among them', () => {
    render(<Hero />)
    const row = screen.getByRole('list', { name: /AI tools software factories are built on/i })
    const names = within(row)
      .getAllByRole('listitem')
      .map((item) => item.querySelector('span:last-child')?.textContent)
    expect(names).toEqual(['Claude Code', 'Codex', 'Cursor', 'Antigravity', 'GitHub Copilot', 'Lovable'])
    expect(within(row).getByRole('link', { name: /Antigravity/ })).toHaveAttribute('href', 'https://antigravity.google/')
    expect(within(row).getByRole('link', { name: /GitHub Copilot/ })).toHaveAttribute(
      'href',
      'https://github.com/features/copilot'
    )
  })

  it('names who leads the work', () => {
    render(<Hero />)
    expect(screen.getByText("I'm Michael Haase. I built Time To Build and I run it myself, with my AI agents.")).toBeInTheDocument()
    // Michael left Lovable on 1 Dec 2026: the hero must not carry the old title.
    expect(screen.queryByText(/Country Head/i)).not.toBeInTheDocument()
  })

  it('keeps "feature factory" out of the headline', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).not.toHaveTextContent(/feature factory/i)
  })
})
