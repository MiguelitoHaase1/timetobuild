import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen } from '@/test/test-utils'
import { Contact } from './Contact'

describe('Contact', () => {
  it('keeps the Meet the team link, and it opens the team', async () => {
    render(<Contact />)
    await userEvent.click(screen.getByRole('button', { name: /Meet the team/i }))
    expect(screen.getByRole('dialog', { name: /Meet the Team/i })).toBeInTheDocument()
  })

  it('pitches Michael above the call to action, leading with Lovable', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why Michael' })
    expect(block).toHaveTextContent(/Country Head for Denmark at Lovable, one of the masters of the software factory/)
    expect(block).toHaveTextContent(/Jabra/)
    expect(block).toHaveTextContent(/software for one, by one/)
    const cta = screen.getByRole('link', { name: /Book 15 minutes with Michael/i })
    expect(block.compareDocumentPosition(cta) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
