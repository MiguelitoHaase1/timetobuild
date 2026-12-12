import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@/test/test-utils'
import { Hero } from './Hero'
import { hero, heroVideo } from '@/content'

describe('Hero', () => {
  it('renders the main headline', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('From software factory to outcome factory.')
  })

  it('says what is solved and what is not, as an upright quote pinned on Shakespeare', () => {
    render(<Hero />)
    const line = screen.getByText('“Deploying code fast is a solved problem. Producing business outcomes is not.”')
    const quote = line.closest('blockquote')
    expect(quote).not.toBeNull()
    expect(line.className).not.toMatch(/\bitalic\b/)
    const figure = quote?.closest('figure') as HTMLElement
    expect(within(figure).getByText('— William Shakespeare, 1601')).toBeInTheDocument()
    expect(figure.querySelector('figcaption')).toHaveTextContent('William Shakespeare')
  })

  it('shows Shakespeare himself next to the quote, so the joke reads as a joke', () => {
    render(<Hero />)
    const figure = screen.getByTestId('hero-quote')
    const portrait = within(figure).getByRole('img', { name: /William Shakespeare/ })
    expect(portrait).toHaveAttribute('src', '/shakespeare-droeshout.jpg')
  })

  it('does not set engineering against product', () => {
    const { container } = render(<Hero />)
    // Engineers may be named (they are who Michael helps), but not as the problem.
    expect(container).not.toHaveTextContent(/engineering problem/i)
    expect(container).not.toHaveTextContent(/product problem/i)
    expect(container).not.toHaveTextContent(/product partner/i)
  })

  it('underlines the promise in the headline', () => {
    render(<Hero />)
    const accent = screen.getByText('outcome factory.')
    expect(accent).toHaveClass('heading-accent')
    expect(screen.getByRole('heading', { level: 1 })).toContainElement(accent)
  })

  it('says what Michael does for the engineers, in one short paragraph', () => {
    render(<Hero />)
    expect(screen.getByText('I help your AI-assisted software engineers go from “create code fast” to “build business value”.')).toBeInTheDocument()
    expect(screen.queryByText(/Anyone can build a software factory/)).not.toBeInTheDocument()
  })

  it('draws the headline as a moving picture: factory, discovery, outcomes', () => {
    render(<Hero />)
    const picture = screen.getByRole('img', {
      name: 'Code rolls out of the software factory, passes through discovery with customers, and comes out as happy customers, hit targets and growth.',
    })
    expect(picture).toHaveAttribute('data-testid', 'outcome-conveyor')
    // Between the heading and the paragraph.
    const heading = screen.getByRole('heading', { level: 1 })
    const paragraph = screen.getByText(/I help your AI-assisted software engineers/)
    expect(heading.compareDocumentPosition(picture) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(picture.compareDocumentPosition(paragraph) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('has dropped the old squares-to-dots line and its labels', () => {
    const { container } = render(<Hero />)
    expect(screen.queryByTestId('outcome-line')).not.toBeInTheDocument()
    expect(container.querySelector('.outcome-item')).toBeNull()
    expect(screen.queryByText('Software')).not.toBeInTheDocument()
    expect(screen.queryByText('Outcomes')).not.toBeInTheDocument()
  })

  it('has no Talk to Michael button, avatar or one-person line: the header and the closing block carry those', () => {
    const { container } = render(<Hero />)
    expect(screen.queryByRole('link', { name: /Talk to Michael/i })).not.toBeInTheDocument()
    expect(screen.queryByTestId('hero-cta')).not.toBeInTheDocument()
    // One picture: Shakespeare's, next to his quote. The video shows none until it is open.
    expect(Array.from(container.querySelectorAll('img')).map((img) => img.getAttribute('src'))).toEqual(['/shakespeare-droeshout.jpg'])
    expect(container).not.toHaveTextContent(/I'm Michael Haase/)
    expect(container.querySelectorAll('.btn-primary, .btn-secondary')).toHaveLength(0)
    expect(container.querySelector('a[href^="https://hej-michael"]')).toBeNull()
    for (const key of ['ledBy', 'primaryCta', 'toolsLabel']) expect(key in hero, key).toBe(false)
  })

  it('has no tools row: it moved to "Why now"', () => {
    render(<Hero />)
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText(/AI tools software factories are built on/i)).not.toBeInTheDocument()
    expect(screen.queryByAltText('Lovable logo')).not.toBeInTheDocument()
  })

  it('has no scroll link at its foot: the quote is the last thing in the hero', () => {
    render(<Hero />)
    expect(screen.queryByTestId('hero-scroll-cue')).not.toBeInTheDocument()
    expect(screen.queryAllByRole('link')).toHaveLength(0)
    expect('scrollCue' in hero).toBe(false)
  })

  // Michael, 11 Dec 2026: no thumbnail of him, just a play button and what happens in the video.
  // 12 Dec 2026: the play button is big here, and leaves out the length because the line says 90 seconds.
  it('offers the 90-second video under the paragraph with a big play button, closed until tapped', () => {
    render(<Hero />)
    const cue = screen.getByTestId('hero-video-cue')
    const play = within(cue).getByRole('button', { name: `Play video: ${heroVideo!.label}` })
    expect(within(cue).getByTestId('hero-video-play-mark')).toHaveClass('h-14', 'w-14')
    expect(cue).not.toHaveTextContent('1:29')
    const paragraph = screen.getByText(/I help your AI-assisted software engineers/)
    expect(paragraph.compareDocumentPosition(cue) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(cue.compareDocumentPosition(screen.getByTestId('hero-quote')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(play).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByTestId('hero-video-player')).not.toBeInTheDocument()
  })

  // 12 Dec 2026: the eight slides moved up from the problem section. They tell the same story as the video.
  it('offers the eight slides as a quiet line right under the video line, closed and without a picture', () => {
    render(<Hero />)
    const slides = screen.getByRole('button', { name: 'Or swipe it in eight slides' })
    expect(slides).toHaveAttribute('aria-expanded', 'false')
    const cue = screen.getByTestId('hero-video-cue')
    expect(cue.compareDocumentPosition(slides) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(slides.compareDocumentPosition(screen.getByTestId('hero-quote-rule')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.queryByRole('region', { name: 'Slides' })).not.toBeInTheDocument()
    fireEvent.click(slides)
    expect(within(screen.getByTestId('hero-slides')).getByRole('region', { name: 'Slides' })).toBeInTheDocument()
  })

  it('pauses the video when the slides open, and leaves the slides open when the video starts', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
    render(<Hero />)
    const video = within(screen.getByTestId('hero-video-cue')).getByRole('button')
    const slides = screen.getByRole('button', { name: 'Or swipe it in eight slides' })

    fireEvent.click(video)
    expect(pause).not.toHaveBeenCalled()
    fireEvent.click(slides)
    expect(pause).toHaveBeenCalledTimes(1)
    // The player stays where it is, paused, so the visitor can pick it up again.
    expect(screen.getByTestId('hero-video-player')).toBeInTheDocument()

    // The other way round: starting the video again leaves the slides open.
    fireEvent.click(video)
    fireEvent.click(video)
    expect(play).toHaveBeenCalledTimes(2)
    expect(screen.getByRole('region', { name: 'Slides' })).toBeInTheDocument()
    play.mockRestore()
    pause.mockRestore()
  })

  // Michael, 10 Dec 2026: more room before Shakespeare, so the quote reads as its own section.
  it('sets the Shakespeare quote apart with a rule and room above it', () => {
    render(<Hero />)
    const figure = screen.getByTestId('hero-quote')
    const rule = screen.getByTestId('hero-quote-rule')
    expect(rule.compareDocumentPosition(figure) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(rule).toHaveClass('mt-14', 'md:mt-20')
    expect(figure).toHaveClass('mt-14', 'md:mt-20')
  })

  it('opens the player under the line on a tap and keeps the paragraph', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<Hero />)
    expect(play).not.toHaveBeenCalled()
    fireEvent.click(within(screen.getByTestId('hero-video-cue')).getByRole('button'))
    expect(screen.getByTestId('hero-video-player')).toHaveAttribute('src', `${heroVideo!.src}#t=${heroVideo!.startAt}`)
    expect(play).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/I help your AI-assisted software engineers/)).toBeInTheDocument()
    play.mockRestore()
  })

  it('keeps "feature factory" out of the headline', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).not.toHaveTextContent(/feature factory/i)
  })
})
