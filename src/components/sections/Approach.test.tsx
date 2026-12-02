import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Approach } from './Approach'

describe('Approach', () => {
  it('renders the section heading', () => {
    render(<Approach />)
    expect(screen.getByRole('heading', { level: 2, name: /Our Approach/i })).toBeInTheDocument()
  })

  it('says we work alongside the CPO, not instead of them', () => {
    render(<Approach />)
    expect(screen.getByText(/alongside your CPO, not instead of them/i)).toBeInTheDocument()
  })

  it('says who we are a partner to', () => {
    render(<Approach />)
    expect(screen.getByText(/product partner to your CTO and product leadership/i)).toBeInTheDocument()
  })

  it('gives each of the three cards its own icon', () => {
    const { container } = render(<Approach />)
    const icons = Array.from(container.querySelectorAll('ol > li [data-icon]')).map((icon) => icon.getAttribute('data-icon'))
    expect(icons).toEqual(['discovery', 'team', 'service'])
  })

  it('renders the three things we set up', () => {
    render(<Approach />)
    for (const title of ['A continuous discovery model', 'The team', 'A service model']) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument()
    }
    expect(screen.getByText(/The tailoring is where the value is/i)).toBeInTheDocument()
  })

  it('keeps Lovable among the tools and shows its logo', () => {
    render(<Approach />)
    expect(screen.getByRole('list', { name: /Tools we work with/i })).toBeInTheDocument()
    expect(screen.getByAltText('Lovable logo')).toHaveAttribute('src', '/logos/lovable-icon.svg')
  })

  it('shows the discovery rituals as a subsection, in three rows of three', () => {
    render(<Approach />)
    expect(screen.getByRole('heading', { name: /How do you avoid shipping more features, faster, that nobody needed\?/i })).toBeInTheDocument()
    for (const row of ['Understand customers', 'Decide what to build', 'Improve the factory']) {
      expect(screen.getByRole('group', { name: row })).toBeInTheDocument()
    }
    expect(screen.getAllByTestId('team-os-product')).toHaveLength(9)
    expect(screen.getByText(/part of how the team works from week 1/i)).toBeInTheDocument()
  })

  it('puts the rituals before the tools', () => {
    render(<Approach />)
    const rituals = screen.getByRole('heading', { name: /How do you avoid shipping more features/i })
    const tools = screen.getByRole('list', { name: /Tools we work with/i })
    expect(rituals.compareDocumentPosition(tools) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('names the downside: without product thinking, a software factory becomes a feature factory', () => {
    render(<Approach />)
    expect(screen.getByText(/software factory turns into a feature factory/i)).toBeInTheDocument()
  })
})
