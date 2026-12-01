import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Approach } from './Approach'

describe('Approach', () => {
  it('renders the section heading', () => {
    render(<Approach />)
    expect(screen.getByRole('heading', { level: 2, name: /Our Approach/i })).toBeInTheDocument()
  })

  it('renders the framework description', () => {
    render(<Approach />)
    expect(screen.getByText(/world class products/i)).toBeInTheDocument()
  })

  it('renders the three essential elements', () => {
    render(<Approach />)
    expect(screen.getByText(/Availability of World-Class Tools/i)).toBeInTheDocument()
    expect(screen.getByText(/Senior Executive Engagement/i)).toBeInTheDocument()
    expect(screen.getByText(/Train-the-trainer/i)).toBeInTheDocument()
  })

  it('renders team size guidance', () => {
    render(<Approach />)
    expect(screen.getByText(/5-20 people/i)).toBeInTheDocument()
  })

  it('references lean transformations', () => {
    render(<Approach />)
    expect(screen.getByText(/Lean Transformations/i)).toBeInTheDocument()
  })

  it('names Lovable among the tools and shows its logo', () => {
    render(<Approach />)
    expect(screen.getByText(/Claude Code, Codex, Lovable, Obsidian and Wispr Flow/i)).toBeInTheDocument()
    expect(screen.getByAltText('Lovable logo')).toHaveAttribute('src', '/logos/lovable-icon.svg')
  })

  it('calls the logos tools, not partners', () => {
    render(<Approach />)
    expect(screen.getByRole('list', { name: /Tools we roll out/i })).toBeInTheDocument()
    expect(screen.queryByText(/partner/i)).not.toBeInTheDocument()
  })
  it('shows the Team OS as a subsection', () => {
    render(<Approach />)
    expect(screen.getByRole('heading', { name: /How do we start with senior executives and their management teams\?/i })).toBeInTheDocument()
  })

  it('shows the nine Team OS products in three rows', () => {
    render(<Approach />)
    for (const row of ['Set direction', 'Learn as a team', 'Coach individuals']) {
      expect(screen.getByRole('group', { name: row })).toBeInTheDocument()
    }
    for (const title of ['Goal Setting', 'Retro', '1 On 1', 'Performance Review', 'Team Calendar', '360', 'Team Problem Solving', 'Decision Log', 'Presentation Framework']) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
    expect(screen.getByText(/part of how you work from week 1/i)).toBeInTheDocument()
  })

  it('speaks to senior executives and their management teams, not to the CEO alone', () => {
    const { container } = render(<Approach />)
    expect(screen.getByText(/three roles every executive has with a team/i)).toBeInTheDocument()
    expect(screen.getByText(/tailored together with the executives and their management teams/i)).toBeInTheDocument()
    expect(container.textContent).not.toMatch(/CEO/)
  })

  it('puts the Team OS before the tools', () => {
    render(<Approach />)
    const teamOsHeading = screen.getByRole('heading', { name: /How do we start with senior executives/i })
    const tools = screen.getByRole('list', { name: /Tools we roll out/i })
    expect(teamOsHeading.compareDocumentPosition(tools) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
