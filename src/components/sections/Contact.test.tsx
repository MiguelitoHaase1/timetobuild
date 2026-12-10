import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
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

  it('draws the career as a path: one logo per employer, oldest first, Lovable in the past', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    const path = within(block).getByRole('list', { name: 'The path here' })
    const stops = within(path).getAllByRole('heading', { level: 4 }).map((heading) => heading.textContent)
    expect(stops).toEqual([
      'Bank of America',
      'McKinsey & Company',
      'Novozymes',
      'Plant Jammer',
      'Novo Nordisk',
      'Jabra (GN)',
      'Lovable',
    ])
    // Every employer and school shows its logo, and every logo has a name for screen readers.
    for (const name of [...stops, 'London School of Economics', 'University of Copenhagen', 'Dartmouth College']) {
      expect(within(block).getByRole('img', { name: `${name} logo` })).toHaveAttribute('src', expect.stringMatching(/^\/logos\//))
    }
    expect(path).toHaveTextContent('Founding GTM lead, Denmark')
    expect(path).toHaveTextContent('VP, Product Management & Design')
    expect(path).toHaveTextContent('Senior Director, Product Management & Discovery')
    expect(path).toHaveTextContent('I opened the Danish market from zero.')
  })

  it('shows McKinsey, with the promotion from Associate to Engagement Manager as its own step', () => {
    render(<Contact />)
    const path = screen.getByRole('list', { name: 'The path here' })
    const mckinsey = within(path).getByRole('heading', { name: 'McKinsey & Company' }).closest('li') as HTMLElement
    const roles = within(mckinsey).getAllByRole('listitem')
    expect(roles).toHaveLength(2)
    expect(roles[0]).toHaveTextContent(/^Associate2010–2012Step 2 of 8\.$/)
    expect(roles[1]).toHaveTextContent(/Promoted 2012.*Engagement Manager2012–2013Step 3 of 8\./)
    expect(mckinsey).toHaveTextContent('I led project teams in Indonesia, Australia, the UK and Denmark.')
  })

  // Michael, 10 Dec 2026: Novo starts level with Plant Jammer, then a promotion.
  it('puts the first Novo Nordisk role level with Plant Jammer, then shows the promotion', () => {
    render(<Contact />)
    const path = screen.getByRole('list', { name: 'The path here' })
    const stop = (name: string) => within(path).getByRole('heading', { name }).closest('li') as HTMLElement
    expect(within(stop('Plant Jammer')).getByRole('listitem')).toHaveTextContent(/Step 5 of 8\./)
    const novo = within(stop('Novo Nordisk')).getAllByRole('listitem')
    expect(novo[0]).toHaveTextContent(/^Head of Digital Discovery & Portfolio Management2022–2024Step 5 of 8\.$/)
    expect(novo[1]).toHaveTextContent(/Promoted 2024.*Senior Director, Product Management & Discovery2024–2025Step 6 of 8\./)
    expect(within(stop('Lovable')).getByRole('listitem')).toHaveTextContent(/Step 8 of 8\./)
  })

  // Michael, 10 Dec 2026: "First I got a Novo Nordisk job and then I got promoted."
  // So the logo marks where the job started and the promotion label sits on the step after it.
  it.each([
    ['Novo Nordisk', 'Promoted 2024'],
    ['McKinsey & Company', 'Promoted 2012'],
  ])('draws %s as the job first, then %s', (name, label) => {
    render(<Contact />)
    const path = screen.getByRole('list', { name: 'The path here' })
    const employer = within(path).getByRole('heading', { name }).closest('li') as HTMLElement
    const tile = within(employer).getByAltText(`${name} logo`).parentElement as HTMLElement
    expect(tile.style.getPropertyValue('--tile-left')).toBe('25%')
    const steps = employer.querySelector('div[aria-hidden="true"]')!.children
    expect(steps[0]).not.toHaveTextContent(/Promoted/)
    expect(steps[1]).toHaveTextContent(label)
  })

  it('backs the path with the numbers, the schools and the awards from the CV', () => {
    render(<Contact />)
    const block = screen.getByRole('figure', { name: 'Why me' })
    // Plant Jammer, as raised, used and staffed.
    expect(block).toHaveTextContent('€5Mraised for Plant Jammer')
    expect(block).toHaveTextContent('150,000active users and 30,000 customers there')
    // Michael, 10 Dec 2026: 40 reports at Jabra, 18 at Novo Nordisk.
    expect(block).toHaveTextContent('40people reporting to me at Jabra')
    expect(block).toHaveTextContent('18people reporting to me at Novo Nordisk')
    expect(block).toHaveTextContent('40 people reported to me')
    expect(block).toHaveTextContent('Then 18 people reported to me')
    expect(block).toHaveTextContent('4countries where I led McKinsey teams')
    expect(block).toHaveTextContent('MSc Econometrics & Mathematical Economics')
    expect(block).toHaveTextContent('GPA 3.96')
    for (const award of ['IBM Watson AI Prize', 'Creative Business Cup', 'Green Entrepreneur of the Year', 'Foodtech500']) {
      expect(block).toHaveTextContent(award)
    }
    // At most one em dash in the whole block.
    expect((block.textContent ?? '').split('—').length - 1).toBeLessThanOrEqual(1)
  })
})
