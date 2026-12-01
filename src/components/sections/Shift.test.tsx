import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen } from '@/test/test-utils'
import { Shift } from './Shift'

describe('Shift', () => {
  it('renders the section heading', () => {
    render(<Shift />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/Why it is 'Time To Build'/i)
  })

  it('renders the introduction about building', () => {
    render(<Shift />)
    expect(screen.getByText(/they make everyone a builder/i)).toBeInTheDocument()
    expect(screen.getByText(/increased creativity, employee retention, work quality/i)).toBeInTheDocument()
  })

  it('steps through the featured quotes', async () => {
    render(<Shift />)
    expect(screen.getByText('Lenny Rachitsky')).toBeInTheDocument()
    expect(screen.getByText('1/3')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Next quote/i }))
    expect(screen.getByText('Aakash Gupta')).toBeInTheDocument()
    expect(screen.getByText('2/3')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Previous quote/i }))
    await userEvent.click(screen.getByRole('button', { name: /Previous quote/i }))
    expect(screen.getByText('Teresa Torres')).toBeInTheDocument()
  })

  it('uses the dot field from the film as its backdrop, not Superman', () => {
    const { container } = render(<Shift />)
    expect(screen.getByTestId('bloom-field')).toBeInTheDocument()
    expect(container.querySelector('img')).toBeNull()
    expect(container.innerHTML).not.toMatch(/superman/i)
  })

  it('has no examples button', () => {
    render(<Shift />)
    expect(screen.queryByRole('button', { name: /Examples of what AI empowered employees build/i })).not.toBeInTheDocument()
  })
})
