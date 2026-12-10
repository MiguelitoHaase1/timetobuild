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
    expect(screen.getByRole('heading', { level: 2, name: 'Everyone wants a software factory.' })).toBeInTheDocument()
  })

  it('renders the deliverables section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 2, name: 'What I deliver' })).toBeInTheDocument()
    expect(document.body).not.toHaveTextContent(/My approach|What I do/)
  })

  it('labels the menu Why now, Deliverables, Outcomes, and every in-page link lands on a section', () => {
    const { container } = render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const labels = within(nav)
      .getAllByRole('link')
      .map((link) => link.textContent)
    expect(labels).toEqual(['Why now', 'Deliverables', 'Outcomes', 'Get in touch'])
    expect(within(nav).getByRole('link', { name: 'Deliverables' })).toHaveAttribute('href', '#approach')

    const anchors = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThanOrEqual(5)
    for (const anchor of anchors) {
      const target = anchor.getAttribute('href') as string
      expect(container.querySelector(target), target).not.toBeNull()
    }
    expect(container.querySelector('#approach')?.tagName).toBe('SECTION')
  })

  it('keeps one way to book at the top and one at the bottom, and none in the hero', () => {
    const { container } = render(<App />)
    expect(screen.queryByRole('link', { name: /Talk to Michael/i })).not.toBeInTheDocument()
    expect(container.querySelector('#hero a[href^="https://hej-michael"]')).toBeNull()
    expect(within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', { name: 'Get in touch' })).toBeInTheDocument()
    expect(container.querySelector('#contact a[href="https://hej-michael.lovable.app"]')).not.toBeNull()
  })

  it('names the tools in "Why now", below the detailed-view button, not in the hero', async () => {
    const { container } = render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'What is a software factory?' }))
    const row = screen.getByRole('list', { name: 'The AI tools software factories are built on' })
    expect(container.querySelector('#why')).toContainElement(row)
    expect(container.querySelector('#hero')).not.toContainElement(row)
    const detail = screen.getByRole('button', { name: 'See the detailed view' })
    expect(detail.compareDocumentPosition(row) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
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
    await userEvent.click(screen.getByRole('button', { name: 'What is a software factory?' }))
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
    for (const name of [/Get in touch/i, /Book 15 minutes with me/i]) {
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

  it('tells the story in order: hero, why now, the problem, deliverables, outcomes, contact', () => {
    const { container } = render(<App />)
    const ids = Array.from(container.querySelectorAll('section')).map((section) => section.id)
    expect(ids).toEqual(['hero', 'why', 'problem', 'approach', 'impact', 'contact'])
  })

  it('gives each chapter its own colour, and no two neighbours share one', async () => {
    const { container } = render(<App />)
    const backgrounds = Array.from(container.querySelectorAll('section')).map(
      (section) => section.className.split(/\s+/).find((name) => name.startsWith('bg-')) ?? 'none'
    )
    expect(backgrounds).toEqual(['bg-cream', 'bg-charcoal', 'bg-ember', 'bg-cream', 'bg-sage-tint', 'bg-text-primary'])
    backgrounds.forEach((background, index) => {
      if (index > 0) expect(background, `section ${index}`).not.toBe(backgrounds[index - 1])
    })
    // The problem is told apart from the software factory: different section, different colour.
    await userEvent.click(screen.getByRole('button', { name: 'What is a software factory?' }))
    const factory = screen.getByRole('figure', { name: /^The software factory: six stations/i })
    expect(screen.getByTestId('why-section')).toContainElement(factory)
    expect(screen.getByTestId('problem-section')).not.toContainElement(factory)
    expect(screen.getByTestId('problem-section')).toContainElement(screen.getByTestId('problem-statement'))
    // Every section after "Why now" slides over the one before it.
    for (const id of ['problem-section', 'deliverables-section', 'outcomes-section', 'contact-section']) {
      expect(screen.getByTestId(id), id).toHaveClass('sheet')
    }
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
        problem: content.problem,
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

    it('says in the closing block that one person runs this, with his agents', () => {
      render(<App />)
      const whyMe = screen.getByRole('figure', { name: 'Why me' })
      expect(within(whyMe).getByText('I run Time To Build myself. My AI agents do the heavy lifting.')).toBeInTheDocument()
      expect(screen.getByText('At Time To Build, I make sure your software factory has great, fast discovery built in.')).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'What I deliver' })).toBeInTheDocument()
      expect(screen.getByText(/^I work with a handful of companies at a time\./)).toBeInTheDocument()
    })

    it('keeps Time To Build as the name of the practice', () => {
      render(<App />)
      expect(document.body).toHaveTextContent(/© \d{4} Time To Build · Michael Haase/)
      expect(content.site.independence).toMatch(/^Time To Build is an independent one-person consultancy run by Michael Haase\. I am not Lovable/)
    })
  })
})
