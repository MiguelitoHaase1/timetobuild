import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { openSections, render, renderOpen, screen, within } from '@/test/test-utils'
import App from './App'
import * as content from '@/content'

describe('App', () => {
  it('renders the Hero section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'From software factory to outcome factory.' })).toBeInTheDocument()
  })

  it('never calls Michael Country Head at Lovable, anywhere on the page', () => {
    renderOpen(<App />)
    expect(document.body).not.toHaveTextContent(/Country Head/i)
  })

  it('renders the Shift section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 2, name: 'Everyone wants a software factory.' })).toBeInTheDocument()
  })

  it('opens the approach section on the statement about delivery and discovery', () => {
    render(<App />)
    const statement = screen.getByRole('heading', { level: 2, name: /^Most factories are built for delivery\./ })
    expect(screen.getByTestId('deliverables-section')).toContainElement(statement)
    expect(document.body).not.toHaveTextContent(/My approach|What I do|What I deliver/)
  })

  it('labels the menu Why now, The problem, Approach, Outcomes, and every in-page link lands on a section', () => {
    const { container } = render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const links = within(nav).getAllByRole('link')
    expect(within(nav).getByRole('button', { name: 'Get in touch' })).toBeInTheDocument()
    expect(links.map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Why now', '#why'],
      ['The problem', '#problem'],
      ['Approach', '#approach'],
      ['Outcomes', '#impact'],
    ])

    const anchors = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThanOrEqual(5)
    for (const anchor of anchors) {
      const target = anchor.getAttribute('href') as string
      expect(container.querySelector(target), target).not.toBeNull()
    }
    for (const id of ['#why', '#problem', '#approach', '#impact']) expect(container.querySelector(id)?.tagName, id).toBe('SECTION')
  })

  // Michael, 12 Dec 2026: closed, the four sections read as one argument, with a small line and a progress bar over each.
  it('tells the story in four closed sections: label, progress, headline and button', () => {
    const { container } = render(<App />)
    const story = Array.from(container.querySelectorAll<HTMLElement>('#why, #problem, #approach, #impact')).map((section) => ({
      label: within(section).getByTestId('story-step').textContent,
      progress: within(section).getByRole('img', { name: /^Part/ }).getAttribute('aria-label'),
      filled: section.querySelectorAll('[data-on="true"]').length,
      heading: within(section).getByRole('heading', { level: 2 }).textContent,
      button: within(section).getByTestId('story-toggle').textContent,
      open: within(section).getByTestId('story-toggle').getAttribute('aria-expanded'),
    }))
    expect(story).toEqual([
      { label: "What's happening now", progress: 'Part 1 of 4', filled: 1, heading: 'Everyone wants a software factory.', button: 'What is a software factory?', open: 'false' },
      { label: 'The problem I solve', progress: 'Part 2 of 4', filled: 2, heading: "Your software factory builds whatever it's fed.", button: 'Explore the problem', open: 'false' },
      {
        label: 'How I solve it',
        progress: 'Part 3 of 4',
        filled: 3,
        heading: 'Most factories are built for delivery. Discovery decides whether they produce business outcomes.',
        button: 'Explore what changes',
        open: 'false',
      },
      { label: 'What you gain', progress: 'Part 4 of 4', filled: 4, heading: 'You defend the core and gain a new revenue line.', button: 'Explore the outcomes', open: 'false' },
    ])
  })

  it('puts the eight slides on the first screen, not in the problem section', () => {
    const { container } = render(<App />)
    const slides = screen.getByRole('button', { name: 'Or swipe it in eight slides' })
    expect(container.querySelector('#hero')).toContainElement(slides)
    expect(screen.getAllByRole('button', { name: /eight slides/i })).toHaveLength(1)
  })

  it('gives each of the four sections with a video its own one', () => {
    const { container } = render(<App />)
    const cues = Array.from(container.querySelectorAll('[data-testid$="-video-cue"]')).map((cue) => [
      cue.closest('section')?.id,
      cue.textContent,
    ])
    expect(cues).toEqual([
      ['hero', 'Time To Build in 90 seconds'],
      ['problem', '1:29How speed becomes a liability'],
      ['approach', '1:01What I learned from 100 companies'],
      ['impact', '1:50What Jabra headsets taught me'],
    ])
  })

  it('keeps one way to book at the top and one at the bottom, and none in the hero', () => {
    const { container } = render(<App />)
    expect(screen.queryByRole('link', { name: /Talk to Michael/i })).not.toBeInTheDocument()
    expect(within(container.querySelector('#hero') as HTMLElement).queryByRole('button', { name: /Book|Get in touch/i })).not.toBeInTheDocument()
    expect(within(screen.getByRole('navigation', { name: 'Main' })).getByRole('button', { name: 'Get in touch' })).toBeInTheDocument()
    expect(within(container.querySelector('#contact') as HTMLElement).getByRole('button', { name: 'Book 15 minutes with me' })).toBeInTheDocument()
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
    renderOpen(<App />)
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
    renderOpen(<App />)
    expect(screen.queryByText(/I am not Lovable/i)).not.toBeInTheDocument()
  })

  it('opens the booking pop-up from every contact button, and links to no other booking page or mail', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ slots: [], error: false })))
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Or swipe it in eight slides' }))
    for (const name of [/Get in touch/i, /Book 15 minutes with me/i, /Book 15 minutes\.$/i]) {
      const [button] = screen.getAllByRole('button', { name })
      await userEvent.click(button)
      const dialog = await screen.findByRole('dialog', { name: 'Book a call with me' })
      await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    }
    vi.unstubAllGlobals()
    expect(document.querySelector('a[href*="hej-michael"]')).toBeNull()
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull()
  })

  it('has dropped the old lines: no engineering-versus-product split, no forward-deployed offer on the page itself', () => {
    renderOpen(<App />)
    for (const gone of [/nobody knows their customers better/i, /Forward-deployed/i, /engineering problem/i, /product problem/i, /your CPO/i]) {
      expect(document.body).not.toHaveTextContent(gone)
    }
  })

  it('names business value and business outcomes', () => {
    render(<App />)
    expect(document.body).toHaveTextContent(/to “build business value”/)
    expect(document.body).toHaveTextContent(/Producing business outcomes is not\./)
  })

  it('has no Superman anywhere on the page', () => {
    const { container } = renderOpen(<App />)
    expect(container.innerHTML).not.toMatch(/superman|superpower|before-hero/i)
  })

  it('opens on the hero, with no film above it', () => {
    render(<App />)
    expect(screen.queryByTestId('opening-film')).not.toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('tells the story in order: hero, why now, the problem, the approach, outcomes, contact', () => {
    const { container } = render(<App />)
    const ids = Array.from(container.querySelectorAll('section')).map((section) => section.id)
    expect(ids).toEqual(['hero', 'why', 'problem', 'approach', 'impact', 'contact'])
  })

  it('gives each story section its own colour, and no two neighbours share a colour', () => {
    const { container } = render(<App />)
    const backgrounds = Array.from(container.querySelectorAll('section')).map(
      (section) => section.className.split(/\s+/).find((name) => name.startsWith('bg-')) ?? 'none'
    )
    expect(backgrounds).toEqual(['bg-cream', 'bg-charcoal', 'bg-cream', 'bg-cream-panel', 'bg-coral', 'bg-charcoal'])
    backgrounds.forEach((background, index) => {
      if (index > 0) expect(background, `section ${index}`).not.toBe(backgrounds[index - 1])
    })
    // The problem is told apart from the software factory: different section, different colour.
    openSections(container)
    const factory = screen.getByRole('figure', { name: /^The software factory: six stations/i })
    expect(screen.getByTestId('why-section')).toContainElement(factory)
    expect(screen.getByTestId('problem-section')).not.toContainElement(factory)
    expect(screen.getByTestId('problem-section')).toContainElement(screen.getByTestId('factory-flow'))
    // Every section after "Why now" carries the plain section boundary.
    for (const id of ['problem-section', 'deliverables-section', 'outcomes-section', 'contact-section']) {
      expect(screen.getByTestId(id), id).toHaveClass('sheet')
    }
  })

  describe('first person: this is Michael and his agents, not a "we"', () => {
    // Case-sensitive on purpose: "the US" is a place, "us" is the practice.
    const PLURAL = /\b(We|we|Our|our|Ours|ours|Us|us|Ourselves|ourselves)\b/

    it('has no we, our or us anywhere on the rendered page', () => {
      renderOpen(<App />)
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
        partners: content.partners,
        site: content.site,
      }
      for (const [name, block] of Object.entries(own)) {
        expect(JSON.stringify(block).match(new RegExp(PLURAL, 'g')) ?? [], name).toEqual([])
      }
    })

    it('speaks as I in the closing block and the deliverables', () => {
      render(<App />)
      const whyMe = screen.getByRole('figure', { name: 'Why me' })
      expect(within(whyMe).getByText(/^I'm Michael Haase\./)).toBeInTheDocument()
      expect(screen.getByText(/^I build great, fast discovery into yours\. I work with you/)).toBeInTheDocument()
      expect(screen.getByText(/^I work with a handful of companies at a time\./)).toBeInTheDocument()
    })

    it('keeps Time To Build as the name of the practice', () => {
      renderOpen(<App />)
      expect(document.body).toHaveTextContent(/© \d{4} Time To Build · Michael Haase/)
      expect(content.site.independence).toMatch(/^Time To Build is an independent one-person consultancy run by Michael Haase\. I am not Lovable/)
    })
  })
})
