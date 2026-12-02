import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Examples } from './Examples'

describe('Examples', () => {
  it('renders the section heading', () => {
    render(<Examples />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Two outcomes')
  })

  it('says how long engagements run', () => {
    render(<Examples />)
    expect(screen.getByText(/3 to 18 months/i)).toHaveTextContent(/step back into coaching/i)
  })

  it('shows exactly two boxes, one per outcome', () => {
    render(<Examples />)
    const steps = screen.getAllByRole('listitem').map((item) => item.querySelector('p')?.textContent)
    expect(steps).toEqual(['Defend the core', 'A new revenue line'])
  })

  it('no longer carries the ADP research or Lovable', () => {
    render(<Examples />)
    expect(screen.queryByText(/ADP Research/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Lovable/i)).not.toBeInTheDocument()
  })
})
