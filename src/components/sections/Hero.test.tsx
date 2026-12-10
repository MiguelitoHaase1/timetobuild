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
    // Two pictures: the first frame of Michael's video as its play button, and Shakespeare's next to his quote.
    expect(Array.from(container.querySelectorAll('img')).map((img) => img.getAttribute('src'))).toEqual(['/videos/ttb-intro-short-poster.jpg', '/shakespeare-droeshout.jpg'])
    expect(screen.getByTestId('hero-video-line')).toContainElement(screen.getByTestId('hero-video-still'))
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

  it("sets the 90-second video's still to the left of the paragraph, closed until tapped", () => {
    render(<Hero />)
    const line = screen.getByTestId('hero-video-line')
    const paragraph = screen.getByText(/I help your AI-assisted software engineers/)
    const play = screen.getByRole('button', { name: `Play video: ${heroVideo!.label}` })
    expect(line).toContainElement(paragraph)
    expect(line).toContainElement(play)
    // The still comes first, so on the page it sits to the left of the words it explains.
    expect(play.compareDocumentPosition(paragraph) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(within(play).getByTestId('hero-video-still')).toHaveAttribute('src', heroVideo!.poster)
    expect(within(play).getByText(heroVideo!.length)).toBeInTheDocument()
    expect(play).toHaveAttribute('aria-expanded', 'false')
    expect(line.compareDocumentPosition(screen.getByTestId('hero-quote')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.queryByTestId('video-box')).not.toBeInTheDocument()
    expect(screen.queryByTestId('hero-video-player')).not.toBeInTheDocument()
  })

  // Michael, 10 Dec 2026: the still was too dominating. Smaller, so the words lead.
  it('keeps the video still small next to the paragraph', () => {
    render(<Hero />)
    const play = screen.getByRole('button', { name: `Play video: ${heroVideo!.label}` })
    expect(play).toHaveClass('w-[84px]', 'md:w-[112px]')
    expect(play.className).not.toMatch(/w-\[148px\]/)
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

  it('grows the still into the player on a tap, keeps the paragraph, and closes again', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    render(<Hero />)
    expect(play).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: `Play video: ${heroVideo!.label}` }))
    const player = screen.getByTestId('hero-video-player')
    expect(player).toHaveAttribute('src', `${heroVideo!.src}#t=${heroVideo!.startAt}`)
    expect(player).toHaveAttribute('poster', heroVideo!.poster)
    expect(player).toHaveAttribute('controls')
    expect(player).not.toHaveAttribute('autoplay')
    expect(play).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/I help your AI-assisted software engineers/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: `Close video: ${heroVideo!.label}` }))
    expect(screen.queryByTestId('hero-video-player')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: `Play video: ${heroVideo!.label}` }))
    fireEvent.keyDown(screen.getByTestId('hero-video-line'), { key: 'Escape' })
    expect(screen.queryByTestId('hero-video-player')).not.toBeInTheDocument()
    play.mockRestore()
  })

  it('keeps "feature factory" out of the headline', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).not.toHaveTextContent(/feature factory/i)
  })
})
