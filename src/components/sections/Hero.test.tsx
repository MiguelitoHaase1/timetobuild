import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the main headline', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/How is your AI?/i)
  })

  it('renders AI transformation messaging', () => {
    render(<Hero />)
    expect(screen.getByText(/AI enablement of your workforce is not an IT project/i)).toBeInTheDocument()
  })

  it('renders consultancy callout', () => {
    render(<Hero />)
    expect(screen.getByText(/onboards your organization to AI\. We start with senior executives and their management teams\./i)).toBeInTheDocument()
    expect(screen.getAllByText(/Time To Build/i).length).toBeGreaterThan(0)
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
    const items = screen.getByRole('list', { name: /tools your people will build with/i }).querySelectorAll('li')
    expect(items).toHaveLength(6)
    expect(items[0]).not.toHaveTextContent('Lovable')
    expect(screen.getByAltText('Lovable logo')).toHaveAttribute('src', '/logos/lovable-icon.svg')
    expect(screen.queryByText(/Lovable at the enterprise/i)).not.toBeInTheDocument()
  })
})
