import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, renderOpen, screen, within } from '@/test/test-utils'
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

  it('opens the approach section on the statement about fast code and business outcomes', () => {
    render(<App />)
    const statement = screen.getByRole('heading', { level: 2, name: /^AI codes fast\./ })
    expect(screen.getByTestId('deliverables-section')).toContainElement(statement)
    expect(screen.getByTestId('deliverables-section')).not.toHaveTextContent(/My approach|What I do|What I deliver/)
  })

  it('labels the menu Software Factory, The problem, My approach, What you gain, and every in-page link lands on a section', () => {
    const { container } = render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const links = within(nav).getAllByRole('link')
    expect(within(nav).getByRole('link', { name: 'Get in touch' })).toBeInTheDocument()
    expect(links.filter((link) => !link.classList.contains('ln-btn')).map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Software Factory', '#why'],
      ['The problem', '#problem'],
      ['My approach', '#approach'],
      ['What you gain', '#impact'],
    ])

    const anchors = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThanOrEqual(5)
    for (const anchor of anchors) {
      const target = anchor.getAttribute('href') as string
      expect(container.querySelector(target), target).not.toBeNull()
    }
    for (const id of ['#why', '#problem', '#approach', '#impact']) expect(container.querySelector(id)?.tagName, id).toBe('SECTION')
  })

  // Michael, 12 Dec 2026: closed, the four sections read as one argument.
  it('tells the story in four closed sections: label, headline and button', () => {
    const { container } = render(<App />)
    const story = Array.from(container.querySelectorAll<HTMLElement>('#why, #problem, #approach, #impact')).map((section) => ({
      label: within(section).getByTestId('story-step').textContent,
      heading: within(section).getByRole('heading', { level: 2 }).textContent,
      button: within(section).getByTestId('story-toggle').textContent?.replace(' ↓', ''),
      open: within(section).getByTestId('story-toggle').getAttribute('aria-expanded'),
    }))
    expect(story).toEqual([
      { label: "What's happening now", heading: 'Everyone wants a software factory.', button: 'What is a software factory?', open: 'false' },
      { label: 'The problem I solve', heading: "Your software factory builds whatever it's fed.", button: 'Explore the problem', open: 'false' },
      {
        label: 'How I solve it',
        heading: 'AI codes fast. Direct it into business outcomes.',
        button: 'The three things I deliver',
        open: 'false',
      },
      { label: 'What you gain', heading: 'You defend the core and gain a new revenue line.', button: 'The two things you gain', open: 'false' },
    ])
  })

  // Michael, 12 Dec 2026: "Drop the slides", and "drop these superfluous notations".
  it('has no slides and none of the notebook\'s own labels', () => {
    const { container } = renderOpen(<App />)
    expect(screen.queryByRole('button', { name: /slides/i })).not.toBeInTheDocument()
    expect(container.innerHTML).not.toContain('/slides/')
    expect(document.body.textContent?.match(/Lab Book|Lab Note|Birkerød|Entry \d|Next entry|Observation|Hypothesis|\bMethod\b|\bResults\b|Fig\.|Recorded by|Witnessed by|\b[MR][1-3]\b/)?.[0]).toBeUndefined()
    expect(readFileSync('src/lab/page.css', 'utf8')).not.toMatch(/counter\(/)
  })

  it('has the logo at the top left, as a link to the top, from Michael\'s own file, and its mark as the browser icon', () => {
    render(<App />)
    const logo = within(screen.getByRole('banner')).getByRole('link', { name: 'Time To Build' })
    expect(logo).toHaveAttribute('href', '#top')
    expect(within(logo).getByRole('img').getAttribute('src')).toMatch(/Time-To-Build\.svg|^data:image\/svg/)
    const drawn = (file: string) => [...readFileSync(file, 'utf8').matchAll(/ d="([^"]+)"/g)].map((match) => match[1])
    expect(drawn('public/piece-t.svg').slice(1)).toEqual(drawn('design/logo/Time-To-Build.svg').slice(0, 2))
  })

  // Michael, 14 Dec 2026: the T on pure white is the icon, and the site is an app he can save on his phone.
  it('can be saved as an app from every page, with the T on pure white', () => {
    const manifest = JSON.parse(readFileSync('public/manifest.json', 'utf8'))
    expect(manifest).toMatchObject({ name: 'Time To Build', id: '/', start_url: '/', scope: '/', display: 'standalone', background_color: '#FFFFFF' })
    const size = (file: string) => { const png = readFileSync(`public/${file}`); return `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}` }
    expect(manifest.icons.map((icon: { sizes: string; purpose: string }) => `${icon.sizes} ${icon.purpose}`)).toEqual(['192x192 any', '512x512 any', '512x512 maskable'])
    for (const icon of manifest.icons) expect(size(icon.src)).toBe(icon.sizes)
    expect(size('piece-t-180.png')).toBe('180x180')
    expect(readFileSync('public/piece-t.svg', 'utf8')).toContain('<path fill="#FFFFFF" d="M0 0h512v512H0z"/>')
    for (const page of ['index.html', 'hej.html', 'listen.html']) {
      const html = readFileSync(page, 'utf8')
      for (const link of ['rel="manifest" href="/manifest.json"', 'rel="apple-touch-icon" href="/piece-t-180.png"', 'rel="icon" type="image/svg+xml" href="/piece-t.svg"']) expect(html, page).toContain(link)
    }
  })

  // Michael, 12 Dec 2026: "take away my avatar from all the thumbnails (too noisy)".
  it('shows no picture of him on a closed video', () => {
    const { container } = render(<App />)
    const covers = container.querySelectorAll('.ln-cover')
    expect(covers).toHaveLength(4)
    for (const cover of covers) expect(cover.querySelector('img')).toBeNull()
  })

  it('shows logos in their own colours: nothing on the page is turned grey', () => {
    const { container } = renderOpen(<App />)
    expect(container.querySelector('.ln-print, .ln-photo, .grayscale')).toBeNull()
    expect(readFileSync('src/lab/page.css', 'utf8')).not.toContain('grayscale')
  })

  it('gives each of the four sections with a video its own one', () => {
    const { container } = render(<App />)
    const videos = Array.from(container.querySelectorAll('[data-testid$="-video-cue"]')).map((cue) => [
      cue.closest('section')?.id,
      cue.closest('figure')?.querySelector('figcaption')?.textContent,
    ])
    expect(videos).toEqual([
      ['hero', expect.stringContaining('Time To Build in 90 seconds')],
      ['problem', expect.stringContaining('How speed becomes a liability')],
      ['approach', expect.stringContaining('What I learned from 100 companies')],
      ['impact', expect.stringContaining('What Jabra headsets taught me')],
    ])
  })

  // Michael, 13 Dec 2026: the first section had no picture, the others have a video.
  it('shows a simple drawing of the factory beside the first section, before anything is opened', () => {
    render(<App />)
    const picture = within(screen.getByTestId('why-section')).getByTestId('why-picture')
    expect(within(picture).getByRole('img', { name: content.shift.picture.label })).toHaveTextContent(/Discovery.*Delivery/)
    expect(picture).toHaveTextContent(content.shift.picture.caption)
  })

  it('keeps one way to book at the top and one at the bottom, and none in the hero', () => {
    const { container } = render(<App />)
    expect(screen.queryByRole('link', { name: /Talk to Michael/i })).not.toBeInTheDocument()
    expect(within(container.querySelector('#hero') as HTMLElement).queryByRole('link', { name: /Book|Get in touch/i })).not.toBeInTheDocument()
    expect(within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', { name: 'Get in touch' })).toBeInTheDocument()
    expect(within(container.querySelector('#contact') as HTMLElement).getByRole('link', { name: 'Book 15 minutes with me' })).toBeInTheDocument()
  })

  it('names the tools in "Why now", below the detailed-view button, not in the hero', async () => {
    const { container } = render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'What is a software factory?' }))
    const row = screen.getByRole('list', { name: 'The AI tools software factories are built on' })
    expect(container.querySelector('#why')).toContainElement(row)
    expect(container.querySelector('#hero')).not.toContainElement(row)
    const detail = screen.getByRole('button', { name: 'How software factories are built' })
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

  // Michael, 13 Dec 2026: to /hej "instead of the modal".
  it('leads to /hej from every contact button, and links to no other booking page or mail', () => {
    render(<App />)
    for (const name of [/Get in touch/i, /Book 15 minutes with me/i]) expect(screen.getByRole('link', { name })).toHaveAttribute('href', '/hej')
    expect(document.querySelector('a[href*="hej-michael"]')).toBeNull()
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull()
  })

  it('has dropped the old lines: no engineering-versus-product split, no forward-deployed offer on the page itself', () => {
    renderOpen(<App />)
    for (const gone of [/nobody knows their customers better/i, /Forward-deployed/i, /engineering problem/i, /product problem/i, /your CPO/i]) {
      expect(document.body).not.toHaveTextContent(gone)
    }
  })

  it('says who it is for, and names business outcomes', () => {
    render(<App />)
    expect(document.body).toHaveTextContent('I help product and engineering leaders turn AI-driven development speed into stronger products and new revenue streams.')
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

  it('tells the story in order: hero, why now, the problem, the approach, outcomes, about, partners, contact', () => {
    const { container } = render(<App />)
    const ids = Array.from(container.querySelectorAll('section')).map((section) => section.id)
    expect(ids).toEqual(['hero', 'why', 'problem', 'approach', 'impact', 'about', 'partners', 'contact'])
  })

  it('tells the problem apart from the software factory: two drawings, two sections', () => {
    renderOpen(<App />)
    const factory = screen.getByTestId('software-factory')
    expect(screen.getByTestId('why-section')).toContainElement(factory)
    expect(screen.getByTestId('problem-section')).not.toContainElement(factory)
    expect(screen.getByTestId('problem-section')).toContainElement(screen.getByTestId('factory-flow'))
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

    it('speaks as I in the closing block, and as Time To Build in the approach', () => {
      render(<App />)
      const whyMe = screen.getByTestId('about')
      expect(within(whyMe).getByText(/^I'm Michael Haase\./)).toBeInTheDocument()
      expect(screen.getByText('Time To Build works alongside your leadership and product team, to build a business outcome factory.')).toBeInTheDocument()
      expect(screen.getByText("I work with a handful of companies at a time. Let's discuss how an outcome factory could work for your company.")).toBeInTheDocument()
    })

    // Michael, 13 Dec 2026.
    it('is a one-man band that can bring in partners, each called by its full name', () => {
      render(<App />)
      const partners = within(screen.getByTestId('partners'))
      expect(partners.getByText('Time To Build is a one-man band.')).toBeInTheDocument()
      const body = partners.getByText(/^When a job needs more people, I can bring in /)
      for (const company of content.partners.companies) expect(body).toHaveTextContent(company.name)
    })

    it('keeps Time To Build as the name of the practice', () => {
      renderOpen(<App />)
      expect(document.body).toHaveTextContent(/© \d{4} Time To Build · Michael Haase/)
      expect(content.site.independence).toMatch(/^Time To Build is an independent one-person consultancy run by Michael Haase\. I am not Lovable/)
    })
  })
})
