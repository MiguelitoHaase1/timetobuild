import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen } from '@/test/test-utils'
import { Examples } from './Examples'

describe('Examples', () => {
  it('renders the section heading', () => {
    render(<Examples />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/Impact/i)
  })

  it('renders the introduction text', () => {
    render(<Examples />)
    expect(screen.getByText(/It starts at the top, spreads to pilot teams in the second month/i)).toBeInTheDocument()
    expect(screen.getByText(/leading indicator of a successful AI transformation/i)).toBeInTheDocument()
  })

  it('tells the timeline in order: role models, pilot teams, company-wide program', () => {
    render(<Examples />)
    const steps = screen.getAllByRole('listitem').map((item) => item.textContent)
    expect(steps).toEqual([
      'Month 1The CEO or key executives are active AI role models, together with their teams.',
      'Month 2We engage more than 10 pilot teams.',
      'First quarterWe roll out an AI adoption program across the company.',
    ])
  })

  it('no longer carries "what employees build" or the Team OS', () => {
    render(<Examples />)
    expect(screen.queryByText(/Employees will start using AI to build/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/How do we start with senior executives/i)).not.toBeInTheDocument()
  })

  it('does not single out Lovable in the capability cards', () => {
    render(<Examples />)
    expect(screen.queryByText(/Lovable/i)).not.toBeInTheDocument()
    expect(screen.queryByAltText('Lovable logo')).not.toBeInTheDocument()
  })

  it('opens the ADP research when the thumbnail is clicked', async () => {
    render(<Examples />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Employee engagement/i }))
    expect(screen.getAllByText(/ADP Research/i).length).toBeGreaterThan(1)
  })
})
