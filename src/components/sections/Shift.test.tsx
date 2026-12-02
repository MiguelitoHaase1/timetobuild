import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Shift } from './Shift'

describe('Shift', () => {
  it('renders the section heading', () => {
    render(<Shift />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/Why it is 'Time To Build'/i)
  })

  it('tells the shift: factories today, customers building on them next', () => {
    render(<Shift />)
    expect(screen.getByText(/Companies of every kind are building software factories/i)).toBeInTheDocument()
    expect(screen.getByText(/open parts of that factory to their customers' agents/i)).toBeInTheDocument()
    expect(screen.getByText(/nobody knows their customers better/i)).toBeInTheDocument()
  })

  it('has no quote carousel', () => {
    render(<Shift />)
    expect(screen.queryByRole('button', { name: /Next quote/i })).not.toBeInTheDocument()
  })

  it('uses the dot field from the film as its backdrop, not Superman', () => {
    const { container } = render(<Shift />)
    expect(screen.getByTestId('bloom-field')).toBeInTheDocument()
    expect(container.querySelector('img')).toBeNull()
    expect(container.innerHTML).not.toMatch(/superman/i)
  })
})
