import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { Contact } from './Contact'

describe('Contact', () => {
  it('has no "Ready for an outcome factory?" heading, but keeps the closing line and the booking button', () => {
    render(<Contact />)
    expect(screen.queryByText('Ready for an outcome factory?')).not.toBeInTheDocument()
    expect(screen.getByText(/I work with a handful of companies at a time/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Book 15 minutes with me/i })).toHaveAttribute('href', 'https://hej-michael.lovable.app')
  })

  it('keeps the Meet the team link, and it opens the team', async () => {
    render(<Contact />)
    await userEvent.click(screen.getByRole('button', { name: /Meet the team/i }))
    expect(screen.getByRole('dialog', { name: /Meet the Team/i })).toBeInTheDocument()
  })

  it('pitches Michael above the call to action, without the old Lovable title', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    expect(block).toHaveTextContent(/seen from the inside what it takes to turn AI-built software into outcomes/)
    expect(block).toHaveTextContent("I'm Michael Haase.")
    // Michael, 10 Dec 2026: the "I run Time To Build myself" line goes from this block.
    expect(screen.queryByTestId('why-me-solo')).not.toBeInTheDocument()
    expect(block).not.toHaveTextContent(/I run Time To Build myself|heavy lifting/)
    // Michael, 10 Dec 2026: the thesis line goes from this block.
    expect(block).not.toHaveTextContent(/My thesis/)
    expect(block).not.toHaveTextContent(/\b(He|His)\b/)
    // Michael's call, 5 Dec 2026: he has left Lovable, so the title goes.
    expect(block).not.toHaveTextContent(/Country Head|at Lovable/i)
    const cta = screen.getByRole('link', { name: /Book 15 minutes with me/i })
    expect(block.compareDocumentPosition(cta) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  // Michael, 12 Dec 2026: name the companies he brings in, with their logos, right under "I'm Michael Haase".
  it('says who Michael brings in when a job needs more people, with a logo and a link for each', () => {
    render(<Contact />)
    const partners = within(screen.getByRole('figure', { name: 'Why me' })).getByTestId('partners')
    expect(partners).toHaveTextContent(
      'Time To Build is me.When a job needs more people, I bring in Heyra, Implement, Institute of AI or Framna. I put the team together, and I stay responsible for the result.'
    )
    const links = within(within(partners).getByRole('list', { name: 'Companies I bring in' })).getAllByRole('link')
    expect(links.map((link) => [within(link).getByRole('img').getAttribute('alt'), link.getAttribute('href')])).toEqual([
      ['Heyra', 'https://heyra.ai'],
      ['Implement Consulting Group', 'https://implementconsultinggroup.com'],
      ['Institute of AI', 'https://www.instituteof.ai'],
      ['Framna', 'https://framna.com'],
    ])
    expect(screen.getByText(/^I'm Michael Haase\./).compareDocumentPosition(partners) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(partners.compareDocumentPosition(screen.getByRole('list', { name: 'Where I have worked' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  // Michael, 10 Dec 2026: no staircase, no promotions. A wall of fame with the most senior role per employer.
  it('shows a wall of fame: one logo per employer, biggest brands first, with the most senior role there', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    const employers = within(within(block).getByRole('list', { name: 'Where I have worked' })).getAllByRole('listitem')
    const expected = [
      // Michael, 10 Dec 2026: the most impressive brands first. McKinsey right under Lovable, Novozymes last.
      ['Lovable', 'Founding GTM lead, Denmark'],
      ['McKinsey & Company', 'Engagement Manager'],
      ['Jabra (GN)', 'VP, Product Management & Design'],
      ['Novo Nordisk', 'Senior Director, Product Management & Discovery'],
      ['Bank of America', 'Commodity Strategist'],
      ['Plant Jammer', 'Founder & CEO'],
      ['Novozymes', 'Senior Business Development Manager'],
    ]
    expect(employers).toHaveLength(expected.length)
    expected.forEach(([name, role], index) => {
      const logo = within(employers[index]).getByRole('img', { name: `${name} logo` })
      expect(logo).toHaveAttribute('src', expect.stringMatching(/^\/logos\//))
      expect(employers[index]).toHaveTextContent(role)
    })
    // Lovable is in the past tense.
    expect(employers[0]).toHaveTextContent('I opened the Danish market from zero.')
  })

  it('puts the team size in the text of the role, not in a row of numbers', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    const tile = (name: string) => within(block).getByRole('img', { name: `${name} logo` }).closest('li') as HTMLElement
    expect(tile('Jabra (GN)')).toHaveTextContent('40 people reported to me')
    expect(tile('Novo Nordisk')).toHaveTextContent('18 people reported to me')
    expect(tile('Plant Jammer')).toHaveTextContent('18 people reported to me. Raised €5M, 150,000 active users.')
    expect(tile('McKinsey & Company')).toHaveTextContent('I led teams in Indonesia, Australia, the UK and Denmark.')
    expect(block).not.toHaveTextContent(/In numbers|people reporting to me|raised for Plant Jammer/)
  })

  // Michael, 10 Dec 2026: the LinkedIn link is a natural part of the profile.
  it('links to Michael\'s LinkedIn profile from the profile, in a new tab', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    const link = within(block).getByRole('link', { name: /My LinkedIn profile/ })
    expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/%F0%9F%8C%B1-michael-haase-5722b46/')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
    expect(link.compareDocumentPosition(within(block).getByText(/^I'm Michael Haase\./)) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy()
  })

  it('has no staircase and no promotions', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    expect(block).not.toHaveTextContent(/Promoted|Seniority|The path here|Step \d of \d/i)
    // Only the most senior role per employer: the earlier ones are gone.
    expect(block).not.toHaveTextContent(/Associate|Head of Digital Discovery/)
  })

  it('keeps the schools, each with its logo', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    const schools = within(block).getByRole('list', { name: 'Education' })
    for (const name of ['London School of Economics', 'University of Copenhagen', 'Dartmouth College']) {
      expect(within(schools).getByRole('img', { name: `${name} logo` })).toHaveAttribute('src', expect.stringMatching(/^\/logos\//))
    }
    expect(schools).toHaveTextContent('MSc Econometrics & Mathematical Economics')
    expect(schools).toHaveTextContent('BSc & MSc Economics · 95th percentile')
    expect(schools).toHaveTextContent('GPA 3.96')
  })

  // Michael, 10 Dec 2026: the tools moved into deliverable 2, the team.
  it('leaves the tools to the team deliverable', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    expect(within(block).queryByRole('list', { name: 'The tools I work with every day' })).not.toBeInTheDocument()
  })

  it('keeps the block quiet: at most one em dash', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    expect((block.textContent ?? '').split('—').length - 1).toBeLessThanOrEqual(1)
  })
  it('sets "Why me" straight on the stone band, with no card around it and no white text in it', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    expect(block.className).not.toMatch(/rounded|bg-/)
    expect(block.closest('.bg-cream-panel')).not.toBeNull()
    expect(block.className).not.toMatch(/bg-white\/|border-white/)
    expect(screen.getByTestId('contact-section')).toHaveClass('bg-charcoal')
    const white = Array.from(block.querySelectorAll('*')).filter((el) =>
      (el.getAttribute('class') ?? '').split(/\s+/).some((name) => /^(text|border)-white/.test(name))
    )
    expect(white.map((el) => el.outerHTML.slice(0, 80))).toEqual([])
  })

  it('shows the employer logos in their real brand colours, Jabra on its yellow plaque', () => {
    render(<Contact />)
    const logos = screen.getAllByRole('img', { name: / logo$/ })
    expect(logos.length).toBeGreaterThan(0)
    logos.forEach((logo) => expect(logo.className).not.toMatch(/grayscale|opacity-/))
    const jabra = screen.getByRole('img', { name: 'Jabra (GN) logo' })
    expect(jabra.parentElement).toHaveStyle({ backgroundColor: '#FFD100' })
  })

  it('gives Why me an #about anchor, so the photo up the page can jump to it', () => {
    const { container } = render(<Contact />)
    const about = container.querySelector('#about')
    expect(about).not.toBeNull()
    expect(about).toContainElement(screen.getByRole('figure', { name: 'Why me' }))
  })
})
