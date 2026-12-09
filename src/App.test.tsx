import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import App from './App'
import * as content from '@/content'

describe('App', () => {
  it('renders the Hero section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'From software factory to outcome factory.' })).toBeInTheDocument()
  })

  it('never calls Michael Country Head at Lovable, anywhere on the page', () => {
    render(<App />)
    expect(document.body).not.toHaveTextContent(/Country Head/i)
  })

  it('renders the Shift section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 2, name: /Why it is 'Time To Build'/i })).toBeInTheDocument()
  })

  it('renders the Approach section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 2, name: 'My approach' })).toBeInTheDocument()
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
    expect(screen.queryByText(/I am not Lovable/i)).not.toBeInTheDocument()
  })

  it('sends every contact button to the hej-michael booking page, not to mail', () => {
    render(<App />)
    for (const name of [/Get in touch/i, /Talk to Michael/i, /Book 15 minutes with me/i]) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', 'https://hej-michael.lovable.app')
    }
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull()
  })

  it('has dropped the old lines: no engineering-versus-product split, no forward-deployed offer on the page itself', () => {
    render(<App />)
    for (const gone of [/nobody knows their customers better/i, /Forward-deployed/i, /engineering problem/i, /product problem/i, /your CPO/i]) {
      expect(document.body).not.toHaveTextContent(gone)
    }
  })

  it('names business value and business outcomes', () => {
    render(<App />)
    expect(document.body).toHaveTextContent(/turns them into business value/)
    expect(document.body).toHaveTextContent(/Making it produce business outcomes is the unsolved one/)
  })

  it('has no Superman anywhere on the page', () => {
    const { container } = render(<App />)
    expect(container.innerHTML).not.toMatch(/superman|superpower|before-hero/i)
  })

  it('opens on the hero, with no film above it', () => {
    render(<App />)
    expect(screen.queryByTestId('opening-film')).not.toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('tells the story in order: hero, why now, approach, outcomes, contact', () => {
    const { container } = render(<App />)
    const ids = Array.from(container.querySelectorAll('section')).map((section) => section.id)
    expect(ids).toEqual(['hero', 'why', 'approach', 'impact', 'contact'])
  })

  describe('first person: this is Michael and his agents, not a "we"', () => {
    // Case-sensitive on purpose: "the US" is a place, "us" is the practice.
    const PLURAL = /\b(We|we|Our|our|Ours|ours|Us|us|Ourselves|ourselves)\b/

    it('has no we, our or us anywhere on the rendered page', () => {
      render(<App />)
      const text = document.body.textContent ?? ''
      expect(text.match(new RegExp(PLURAL, 'g')) ?? []).toEqual([])
      expect(text).not.toMatch(/We deliver|we help|Our approach|Work with us|Led by/i)
    })

    it('has none in the copy behind the modals either, outside quoted third parties', () => {
      // Third-party quotes keep their own words: powerUserQuotes, additionalQuotes and proof are left out.
      const { powerUserQuotes, additionalQuotes, ...ownImpact } = content.impact
      expect(powerUserQuotes.length + additionalQuotes.length).toBeGreaterThan(0)
      const own = {
        hero: content.hero,
        shift: content.shift,
        factory: content.softwareFactory,
        factoryDetailed: content.factoryDetailed,
        approach: content.approach,
        teamOs: content.teamOs,
        teamConstellation: content.teamConstellation,
        serviceModel: content.serviceModel,
        impact: ownImpact,
        lovable: content.lovable,
        contact: content.contact,
        michael: content.michael,
        site: content.site,
      }
      for (const [name, block] of Object.entries(own)) {
        expect(JSON.stringify(block).match(new RegExp(PLURAL, 'g')) ?? [], name).toEqual([])
      }
    })

    it('says in the hero and in the closing block that one person runs this, with his agents', () => {
      render(<App />)
      expect(screen.getByText("I'm Michael Haase. I built Time To Build and I run it myself, with my AI agents.")).toBeInTheDocument()
      expect(screen.getByText('I run Time To Build myself. My AI agents do the heavy lifting.')).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'My approach' })).toBeInTheDocument()
      expect(screen.getByText(/^I work with a handful of companies at a time\./)).toBeInTheDocument()
    })

    it('keeps Time To Build as the name of the practice', () => {
      render(<App />)
      expect(document.body).toHaveTextContent(/© \d{4} Time To Build · Michael Haase/)
      expect(content.site.independence).toMatch(/^Time To Build is an independent one-person consultancy run by Michael Haase\. I am not Lovable/)
    })
  })
})
