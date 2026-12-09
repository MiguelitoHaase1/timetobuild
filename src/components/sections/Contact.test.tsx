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

  it('pitches Michael above the call to action, without the old Lovable title', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    expect(block).toHaveTextContent(/seen from the inside what it takes to turn AI-built software into outcomes/)
    expect(block).toHaveTextContent(/Jabra/)
    expect(block).toHaveTextContent('I was the founding GTM lead for Lovable in Denmark. Before that I was VP of Product Software at Jabra')
    expect(block).toHaveTextContent("I'm Michael Haase.")
    expect(block).toHaveTextContent('I run Time To Build myself. My AI agents do the heavy lifting.')
    // The hero no longer says it, so it sits right under the opening line here, set large.
    const solo = screen.getByTestId('why-me-solo')
    expect(solo).toHaveTextContent('I run Time To Build myself. My AI agents do the heavy lifting.')
    expect(solo.previousElementSibling).toHaveTextContent(/^I'm Michael Haase\./)
    expect(solo.className).toMatch(/font-serif/)
    expect(block).toHaveTextContent('My thesis: software for one, by one.')
    expect(block).not.toHaveTextContent(/\b(He|His)\b/)
    // Michael's call, 5 Dec 2026: he has left Lovable, so the title goes.
    expect(block).not.toHaveTextContent(/Country Head|at Lovable/i)
    expect(block).toHaveTextContent(/software for one, by one/)
    const cta = screen.getByRole('link', { name: /Book 15 minutes with me/i })
    expect(block.compareDocumentPosition(cta) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
