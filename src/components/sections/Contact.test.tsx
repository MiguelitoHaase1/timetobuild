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
})
