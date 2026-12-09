import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@/test/test-utils'
import { Shift } from './Shift'
import { shift } from '@/content'

describe('Shift', () => {
  it('renders the section heading', () => {
    render(<Shift />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/Why it is 'Time To Build'/i)
  })

  it('opens on one line: companies of every kind are building software factories', () => {
    const { container } = render(<Shift />)
    expect(screen.getByText(/Companies of every kind are building software factories/i)).toBeInTheDocument()
    expect(container).not.toHaveTextContent(/That part is solved/i)
    expect(container).not.toHaveTextContent(/next chapter is already visible/i)
    expect(container).not.toHaveTextContent(/business logic, APIs and data/i)
    expect(shift.introduction).toHaveLength(1)
  })

  it('ends on Discovery, with "business outcomes" set apart', () => {
    render(<Shift />)
    const punch = screen.getByText('business outcomes.')
    expect(punch.parentElement).toHaveTextContent(
      'Most factories are built for delivery. Discovery decides whether they produce business outcomes.'
    )
  })

  it('no longer says nobody knows their customers better', () => {
    const { container } = render(<Shift />)
    expect(container).not.toHaveTextContent(/nobody knows their customers better/i)
    expect(container).not.toHaveTextContent(/unique advantage/i)
  })

  it('shows the software factory drawing, between the opening line and the closing line', () => {
    render(<Shift />)
    const picture = screen.getByRole('figure', { name: /^The software factory: six stations/i })
    expect(within(picture).getAllByTestId('factory-station')).toHaveLength(6)
    const before = screen.getByText(/Companies of every kind are building software factories/i)
    const after = screen.getByText('business outcomes.')
    expect(before.compareDocumentPosition(picture) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(picture.compareDocumentPosition(after) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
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
