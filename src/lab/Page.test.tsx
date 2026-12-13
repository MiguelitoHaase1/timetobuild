import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import App from '@/App'
import { approach, approachVideo, career, contact, hero, heroVideo, impact, michael, outcomesVideo, partners, problem, problemVideo, shift, site, softwareFactory } from '@/content'

const text = () => (document.body.textContent ?? '').replace(/\s+/g, ' ')
const openAll = async () => {
  for (const toggle of screen.getAllByTestId('story-toggle')) await userEvent.click(toggle)
}

beforeEach(() => {
  HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined)
  HTMLMediaElement.prototype.pause = vi.fn()
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('The Lab Notebook page', () => {
  it('says everything the live page says before anything is opened', () => {
    render(<App />)
    const page = text()
    const words = [
      hero.heading, ...hero.paragraphs, hero.punchline, hero.punchlineBy,
      ...[shift, problem, approach, impact].flatMap((part) => [part.label, part.sentence, part.expand]),
      shift.heading, problem.heading, ...approach.statement, impact.heading,
      ...[heroVideo!, problemVideo, approachVideo, outcomesVideo].flatMap((video) => [video.label, video.length]),
      michael.eyebrow, michael.lead, michael.linkedin.label,
      career.employersLabel, ...career.employers.flatMap((employer) => [employer.role, employer.line]),
      career.educationLabel, ...career.education.flatMap((school) => [school.school, school.degree, school.detail ?? '']), ...career.awards,
      partners.heading, partners.body, site.closingBody, contact.mainText, contact.bookingText, site.headerCta,
      ...site.nav.map((item) => item.label),
    ]
    for (const line of words) expect(page).toContain(line.replace(/\s+/g, ' '))
    for (const company of [...career.employers.map((e) => `${e.name} logo`), ...partners.companies.map((c) => c.name)]) expect(screen.getByAltText(company)).toBeInTheDocument()
  })

  it('opens each part in place with the same detail as the live page', async () => {
    render(<App />)
    expect(screen.queryByTestId('software-factory')).toBeNull()
    await openAll()
    const page = text()
    const words = [
      shift.introduction, shift.toolsLabel, softwareFactory.callout, softwareFactory.loop, ...softwareFactory.zones.flatMap((zone) => zone.stations.map((station) => station.name)),
      problem.introduction, problem.verdict, ...problem.flow.fed.items, problem.flow.factory.line, ...problem.flow.costs.items,
      approach.leadIn, ...approach.cards.flatMap((card) => [card.title, card.today, card.after, card.open]),
      ...impact.milestones.flatMap((milestone) => [milestone.when, milestone.what]),
    ]
    for (const line of words) expect(page).toContain(line.replace(/\s+/g, ' '))
  })

  it('folds a part up from its far end and gives the focus back', async () => {
    render(<App />)
    const part = within(screen.getByTestId('problem-section'))
    await userEvent.click(part.getByTestId('story-toggle'))
    await userEvent.click(part.getByTestId('story-close'))
    expect(part.queryByTestId('factory-flow')).toBeNull()
    expect(part.getByTestId('story-toggle')).toHaveFocus()
  })

  it('puts the drawing or video away while a part is open on a narrow screen, and brings it back', async () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('max-width'), media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
    render(<App />)
    for (const [section, picture] of [['why-section', 'why-picture'], ['problem-section', 'problem-video-cue'], ['deliverables-section', 'approach-video-cue'], ['outcomes-section', 'impact-video-cue']]) {
      const part = within(screen.getByTestId(section))
      expect(part.getByTestId(picture)).toBeInTheDocument()
      await userEvent.click(part.getByTestId('story-toggle'))
      expect(part.queryByTestId(picture)).toBeNull()
      await userEvent.click(part.getByTestId('story-close'))
      expect(part.getByTestId(picture)).toBeInTheDocument()
    }
    // A video that is playing goes too, and comes back closed.
    const problemPart = within(screen.getByTestId('problem-section'))
    await userEvent.click(problemPart.getByRole('button', { name: /^Play video/ }))
    expect(problemPart.getByTestId('problem-video-player')).toBeInTheDocument()
    await userEvent.click(problemPart.getByTestId('story-toggle'))
    expect(problemPart.queryByTestId('problem-video-player')).toBeNull()
    await userEvent.click(problemPart.getByTestId('story-toggle'))
    expect(problemPart.getByRole('button', { name: /^Play video/ })).toBeInTheDocument()
  })

  it('keeps the drawings and videos beside an open part on a wide screen', async () => {
    render(<App />)
    await openAll()
    for (const picture of ['why-picture', 'problem-video-cue', 'approach-video-cue', 'impact-video-cue']) expect(screen.getByTestId(picture)).toBeInTheDocument()
  })

  it('plays a video in its own frame only after a tap, and Escape stops it', async () => {
    render(<App />)
    expect(document.querySelector('video')).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: /^Play video: Time To Build in 90 seconds/ }))
    expect(screen.getByTestId('hero-video-player')).toHaveAttribute('src', `${heroVideo!.src}#t=${heroVideo!.startAt}`)
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByTestId('hero-video-player')).toBeNull()
    expect(screen.getByRole('button', { name: /^Play video: Time To Build in 90 seconds/ })).toHaveFocus()
  })

  it.each([
    [/Continuous discovery habits/, 'discovery-modal'],
    [/AI-assisted product team/, 'team-constellation-modal'],
    [/A service business model/, 'service-model-modal'],
    [/The nine discovery rituals/, 'discovery-modal'],
    [/How governance works/, 'operate-modal'],
    [/How software factories are built/, 'factory-detailed-modal'],
  ])('opens the pop-up behind %s', async (name, modal) => {
    render(<App />)
    await openAll()
    await userEvent.click(screen.getByRole('button', { name }))
    expect(screen.getByTestId(modal)).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByTestId(modal)).toBeNull()
  })
})
