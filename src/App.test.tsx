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

  it('has no Superman anywhere on the page', () => {
    const { container } = render(<App />)
    expect(container.innerHTML).not.toMatch(/superman|superpower|before-hero/i)
  })

  it('plays the film at the top of the page, before the hero', () => {
    render(<App />)
    const film = screen.getByTestId('opening-film')
    const hero = screen.getByRole('heading', { level: 1, name: /How is your AI?/i })
    expect(film.compareDocumentPosition(hero) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('opens the full-screen film on document.body, above the header and every section', async () => {
    const { container } = render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Watch full screen' }))
    const dialog = screen.getByRole('dialog', { name: 'AI at work has one problem' })
    expect(dialog.parentElement).toBe(document.body)
    expect(container.contains(dialog)).toBe(false)
  })

  it('addresses senior executives and their teams; the CEO appears only in the timeline', () => {
    const { container } = render(<App />)
    const mentions = container.textContent?.match(/CEO/g) ?? []
    expect(mentions).toHaveLength(1)
    expect(screen.getByText(/The CEO or key executives are active AI role models/i)).toBeInTheDocument()
  })
})
