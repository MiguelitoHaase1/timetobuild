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
    expect(screen.getByText(/Expect the CEO to be an active AI role model/i)).toBeInTheDocument()
    expect(screen.getByText(/leading indicator of a successful AI transformation/i)).toBeInTheDocument()
  })

  it('renders the three milestones', () => {
    render(<Examples />)
    expect(screen.getByText('1 month')).toBeInTheDocument()
    expect(screen.getByText('2 months')).toBeInTheDocument()
    expect(screen.getByText('1 quarter')).toBeInTheDocument()
    expect(screen.getByText(/rises 30-50%/i)).toBeInTheDocument()
  })

  it('renders what employees build', () => {
    render(<Examples />)
    expect(screen.getByText(/Custom Apps/i)).toBeInTheDocument()
    expect(screen.getByText(/Automated Workflows/i)).toBeInTheDocument()
  })

  it('ties custom apps to Lovable, with its logo', () => {
    render(<Examples />)
    expect(screen.getByText(/Built in Lovable and deployed/i)).toBeInTheDocument()
    expect(screen.getByAltText('Lovable logo')).toHaveAttribute('src', '/logos/lovable-icon.svg')
  })

  it('opens the ADP research when the thumbnail is clicked', async () => {
    render(<Examples />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Employee engagement/i }))
    expect(screen.getAllByText(/ADP Research/i).length).toBeGreaterThan(1)
  })
})
