import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import App from './App'

describe('App', () => {
  it('renders the Hero section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /How is your AI?/i })).toBeInTheDocument()
  })

  it('renders the Shift section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 2, name: /Why it is 'Time To Build'/i })).toBeInTheDocument()
  })

  it('renders the Approach section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 2, name: /Our Approach/i })).toBeInTheDocument()
  })

  it('keeps the Lovable write-up out of the main scroll and the top menu', () => {
    render(<App />)
    const headings = screen.getAllByRole('heading').map((heading) => heading.textContent)
    expect(headings).not.toContain('Lovable at the enterprise')
    expect(screen.queryByText(/What your security team will ask/i)).not.toBeInTheDocument()
    expect(within(screen.getByRole('navigation', { name: 'Main' })).queryByText(/Lovable/i)).not.toBeInTheDocument()
  })

  it('opens the Lovable write-up when a Lovable logo is clicked', async () => {
    render(<App />)
    const [firstLovableChip] = screen.getAllByRole('button', { name: /Lovable: read how it works/i })
    await userEvent.click(firstLovableChip)
    expect(screen.getByRole('dialog', { name: /Lovable at the enterprise/i })).toBeInTheDocument()
  })

  it('keeps the independence line out of the page itself (it lives in the Lovable pop-up)', () => {
    render(<App />)
    expect(screen.queryByText(/independent consultancy\. We are not Lovable/i)).not.toBeInTheDocument()
  })

  it('sends every contact button to the hej-michael booking page, not to mail', () => {
    render(<App />)
    for (const name of [/Get in touch/i, /Talk to Michael/i, /Book 15 minutes with Michael/i]) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', 'https://hej-michael.lovable.app')
    }
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull()
  })
})
