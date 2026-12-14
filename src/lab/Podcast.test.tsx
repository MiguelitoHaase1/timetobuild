import { readFileSync } from 'node:fs'
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import * as posthogReact from '@posthog/react'
import { act, cleanup, fireEvent, render, screen } from '@/test/test-utils'
import App from '@/App'
import { podcast, projects } from '@/content'
import { Listen } from '@/pages/Listen'

/** jsdom has no real media. These stand-ins do what a browser does that the player listens for: they fire the events. */
const play = vi.fn(function (this: HTMLMediaElement) {
  this.dispatchEvent(new Event('play'))
  this.dispatchEvent(new Event('playing'))
  return Promise.resolve()
})
const pause = vi.fn(function (this: HTMLMediaElement) {
  this.dispatchEvent(new Event('pause'))
})
const load = vi.fn()

const mediaSession = { metadata: null as { title: string; artist: string; artwork: { src: string }[] } | null, playbackState: 'none', setActionHandler: vi.fn(), setPositionState: vi.fn() }

const audio = () => screen.getByTestId('podcast-audio') as HTMLAudioElement
const toggle = () => screen.getByTestId('podcast-toggle')
const elapsed = () => screen.getByTestId('podcast-time').textContent
const start = async () => {
  await userEvent.click(toggle())
}
/** What the lock screen would call for one of its buttons. */
const lockScreen = (action: string) => mediaSession.setActionHandler.mock.calls.find(([name]) => name === action)?.[1] as (details: object) => void

/** A phone, or a wide screen. The podcast is on phones only. */
const screenIs = (phone: boolean) => vi.stubGlobal('matchMedia', (query: string) => ({ matches: phone && query.includes('max-width'), media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() }))

/** What the browser remembers between visits. The test environment's own storage is not a real one. */
let kept: Record<string, string> = {}
const storage = (refuses = false) => {
  const refuse = () => { if (refuses) throw new DOMException('denied', 'SecurityError') }
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => { refuse(); return kept[key] ?? null },
    setItem: (key: string, value: string) => { refuse(); kept[key] = value },
    removeItem: (key: string) => { refuse(); delete kept[key] },
  })
}

beforeEach(() => {
  HTMLMediaElement.prototype.play = play
  HTMLMediaElement.prototype.pause = pause
  HTMLMediaElement.prototype.load = load
  mediaSession.metadata = null
  vi.stubGlobal('MediaMetadata', class { constructor(init: object) { Object.assign(this, init) } })
  Object.defineProperty(navigator, 'mediaSession', { configurable: true, value: mediaSession })
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
  kept = {}
  storage()
  screenIs(true)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
  Reflect.deleteProperty(navigator, 'mediaSession')
  Reflect.deleteProperty(navigator, 'share')
})

describe('The podcast, a small box at the bottom of a phone screen', () => {
  it('is there from the start, with the four moments, one line, a play button and an x, and takes no focus', () => {
    render(<App />)
    const box = screen.getByTestId('podcast')
    expect(box).toHaveAccessibleName(podcast.label)
    expect(box).toHaveTextContent(podcast.invite)
    // When it fits: four drawings, in this order, each with a word. They are a list to read, with nothing to press.
    const moments = screen.getByTestId('podcast-moments')
    expect([...moments.querySelectorAll('li')].map((item) => item.textContent)).toEqual(['Driving', 'Walking', 'Cycling', 'Cooking'])
    expect(moments.querySelectorAll('svg')).toHaveLength(4)
    expect(moments.querySelector('button, a')).toBeNull()
    expect(toggle()).toHaveAccessibleName(`${podcast.listen}: ${podcast.title} (7 minutes 26 seconds)`)
    expect(screen.getByTestId('podcast-close')).toHaveAccessibleName(podcast.close)
    expect(podcast.length).toBe(`${Math.floor(podcast.seconds / 60)}:${String(podcast.seconds % 60).padStart(2, '0')}`)
    expect(document.body).toHaveFocus()
    expect(screen.queryByTestId('podcast-back')).toBeNull()
  })

  it('is nowhere on a wide screen: no box, no sound element, no room kept for it', () => {
    screenIs(false)
    render(<App />)
    for (const part of ['podcast', 'podcast-audio', 'podcast-room', 'podcast-back']) expect(screen.queryByTestId(part)).toBeNull()
    expect(document.querySelector('audio')).toBeNull()
  })

  it('is no longer in the opening: that ends with the Shakespeare quote', () => {
    render(<App />)
    const opening = screen.getByTestId('hero-quote').closest('section')!
    expect(opening.contains(screen.getByTestId('podcast'))).toBe(false)
    expect(opening.querySelector('audio')).toBeNull()
  })

  it('leaves as much empty room under the footer as the box is tall, so the whole page scrolls clear of it', () => {
    render(<App />)
    const room = screen.getByTestId('podcast-room')
    expect(parseInt(room.style.height)).toBeGreaterThanOrEqual(88)
    expect(document.querySelector('footer')!.compareDocumentPosition(room) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('asks for nothing before somebody presses play', () => {
    render(<App />)
    expect(audio()).not.toHaveAttribute('src')
    expect(audio()).toHaveAttribute('preload', 'none')
    expect(audio().querySelector('source')).toBeNull()
    expect(play).not.toHaveBeenCalled()
    expect(screen.queryByRole('button', { name: podcast.back })).toBeNull()
    expect(mediaSession.setActionHandler).not.toHaveBeenCalled()
  })

  it('plays and pauses with one button, and opens into a player', async () => {
    render(<App />)
    await start()
    expect(audio()).toHaveAttribute('src', podcast.src)
    expect(play).toHaveBeenCalledTimes(1)
    expect(toggle()).toHaveAccessibleName(podcast.pause)
    expect(toggle()).toHaveFocus()
    expect(screen.getByTestId('podcast')).toHaveTextContent(podcast.locked)
    expect(screen.getByRole('slider', { name: podcast.position })).toBeInTheDocument()

    await userEvent.click(toggle())
    expect(pause).toHaveBeenCalledTimes(1)
    expect(toggle()).toHaveAccessibleName(podcast.play)

    await userEvent.click(toggle())
    expect(play).toHaveBeenCalledTimes(2)
    expect(toggle()).toHaveAccessibleName(podcast.pause)
  })

  it('follows a pause that comes from outside, such as the lock screen', async () => {
    render(<App />)
    await start()
    act(() => audio().pause())
    expect(toggle()).toHaveAccessibleName(podcast.play)
  })

  it('jumps 15 seconds back and forward, and never past either end', async () => {
    render(<App />)
    await start()
    const forward = screen.getByRole('button', { name: podcast.forward })
    const back = screen.getByRole('button', { name: podcast.back })
    await userEvent.click(forward)
    await userEvent.click(forward)
    expect(audio().currentTime).toBe(30)
    expect(elapsed()).toBe('0:30')
    await userEvent.click(back)
    expect(elapsed()).toBe('0:15')
    await userEvent.click(back)
    await userEvent.click(back)
    expect(elapsed()).toBe('0:00')

    fireEvent.change(screen.getByRole('slider', { name: podcast.position }), { target: { value: '440' } })
    expect(elapsed()).toBe('7:20')
    await userEvent.click(forward)
    expect(elapsed()).toBe(podcast.length)
  })

  it('puts the title, the artist and the picture on the lock screen, and its buttons work', async () => {
    render(<App />)
    await start()
    expect(mediaSession.metadata).toMatchObject({ title: 'Time To Build: the short version', artist: 'Michael Haase', artwork: [{ src: podcast.artwork }] })
    expect(mediaSession.setActionHandler.mock.calls.map(([name]) => name)).toEqual(['play', 'pause', 'seekbackward', 'seekforward', 'seekto'])
    expect(mediaSession.playbackState).toBe('playing')

    act(() => lockScreen('pause')({}))
    expect(toggle()).toHaveAccessibleName(podcast.play)
    expect(mediaSession.playbackState).toBe('paused')
    act(() => lockScreen('play')({}))
    expect(toggle()).toHaveAccessibleName(podcast.pause)
    act(() => lockScreen('seekto')({ seekTime: 120 }))
    expect(elapsed()).toBe('2:00')
    act(() => lockScreen('seekforward')({}))
    expect(elapsed()).toBe('2:15')
    act(() => lockScreen('seekbackward')({ seekOffset: 10 }))
    expect(elapsed()).toBe('2:05')
  })

  it('tells the lock screen how far in it is once the file has said its length', async () => {
    render(<App />)
    await start()
    expect(mediaSession.setPositionState).not.toHaveBeenCalled()
    Object.defineProperty(audio(), 'duration', { configurable: true, value: 454.2 })
    fireEvent.durationChange(audio())
    expect(mediaSession.setPositionState).toHaveBeenLastCalledWith({ duration: 454.2, playbackRate: 1, position: 0 })
  })

  it('plays in a browser that has no lock screen controls', async () => {
    Reflect.deleteProperty(navigator, 'mediaSession')
    vi.stubGlobal('MediaMetadata', undefined)
    render(<App />)
    await start()
    expect(toggle()).toHaveAccessibleName(podcast.pause)
    await userEvent.click(screen.getByRole('button', { name: podcast.forward }))
    expect(elapsed()).toBe('0:15')
  })

  it('stops when a video starts', async () => {
    render(<App />)
    await start()
    await userEvent.click(screen.getByRole('button', { name: /^Play video: Time To Build in 90 seconds/ }))
    expect(pause.mock.contexts).toContain(audio())
    expect(toggle()).toHaveAccessibleName(podcast.play)
  })

  it('stops a video that is playing when it starts', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: /^Play video: Time To Build in 90 seconds/ }))
    const video = screen.getByTestId('hero-video-player')
    expect(pause.mock.contexts).not.toContain(video)
    await start()
    expect(pause.mock.contexts).toContain(video)
    expect(toggle()).toHaveAccessibleName(podcast.pause)
  })

  it('says in words when the file does not load, and play tries again', async () => {
    render(<App />)
    await start()
    Object.defineProperty(audio(), 'error', { configurable: true, value: { code: 4 } })
    fireEvent.error(audio())
    expect(screen.getByRole('status')).toHaveTextContent(podcast.failed)
    expect(toggle()).toHaveAccessibleName(podcast.play)

    await userEvent.click(toggle())
    expect(load).toHaveBeenCalledTimes(1)
    expect(play).toHaveBeenCalledTimes(2)
    expect(screen.getByRole('status')).toHaveTextContent(podcast.locked)
  })

  it('says so too when the browser refuses to play', async () => {
    play.mockImplementationOnce(() => Promise.reject(new DOMException('no source', 'NotSupportedError')))
    render(<App />)
    await start()
    expect(await screen.findByText(podcast.failed)).toBeInTheDocument()
  })

  it('carries on from the same place after the connection dropped', async () => {
    render(<App />)
    await start()
    audio().currentTime = 200
    fireEvent.timeUpdate(audio())
    Object.defineProperty(audio(), 'error', { configurable: true, value: { code: 2 } })
    audio().currentTime = 0 // some browsers forget
    fireEvent.error(audio())
    expect(screen.getByRole('status')).toHaveTextContent(podcast.failed)
    await userEvent.click(toggle())
    expect(load).toHaveBeenCalledTimes(1)
    expect(audio().currentTime).toBe(200)
  })

  it('does not get stuck on loading when a headset says play to a podcast that already plays', async () => {
    render(<App />)
    await start()
    play.mockImplementationOnce(() => Promise.resolve())
    await act(async () => lockScreen('play')({}))
    expect(screen.getByRole('status')).toHaveTextContent(podcast.locked)
  })

  it('gives the lock screen back when a video starts, and takes it again when the podcast goes on', async () => {
    render(<App />)
    await start()
    await userEvent.click(screen.getByRole('button', { name: /^Play video: Time To Build in 90 seconds/ }))
    expect(mediaSession.metadata).toBeNull()
    expect(mediaSession.playbackState).toBe('none')
    expect(mediaSession.setActionHandler.mock.calls.slice(-5).every(([, handler]) => handler === null)).toBe(true)
    await userEvent.click(toggle())
    expect(mediaSession.metadata).toMatchObject({ title: podcast.title })
    expect(mediaSession.playbackState).toBe('playing')
  })
})

describe('The x on the podcast box, and the way back', () => {
  const box = () => screen.queryByTestId('podcast')
  const x = () => screen.getByTestId('podcast-close')
  const back = () => screen.getByTestId('podcast-back')

  it('closes the box and leaves one line under the footer, on this visit and the next', async () => {
    render(<App />)
    await userEvent.click(x())
    expect(box()).toBeNull()
    expect(screen.queryByTestId('podcast-room')).toBeNull()
    expect(back()).toHaveTextContent(podcast.bringBack)
    expect(back()).toHaveFocus()
    expect(document.querySelector('footer')!.compareDocumentPosition(back()) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(kept['ttb-podcast-player']).toBe('closed')

    cleanup()
    render(<App />)
    expect(box()).toBeNull()
    expect(back()).toBeInTheDocument()
    expect(document.body).toHaveFocus()
  })

  it('comes back from the line under the footer, also on the visit after', async () => {
    kept['ttb-podcast-player'] = 'closed'
    render(<App />)
    await userEvent.click(back())
    expect(box()).toHaveTextContent(podcast.invite)
    expect(toggle()).toHaveFocus()
    expect(screen.queryByTestId('podcast-back')).toBeNull()
    expect(kept['ttb-podcast-player']).toBeUndefined()
    expect(play).not.toHaveBeenCalled()

    cleanup()
    render(<App />)
    expect(box()).toBeInTheDocument()
  })

  it('stops the sound when it is pressed while the podcast plays, and gives the lock screen back', async () => {
    render(<App />)
    await start()
    expect(mediaSession.metadata).not.toBeNull()
    expect(x()).toHaveAccessibleName(podcast.stopAndClose)
    await userEvent.click(x())
    expect(pause.mock.contexts).toContain(audio())
    expect(box()).toBeNull()
    expect(mediaSession.metadata).toBeNull()
    expect(document.querySelectorAll('audio')).toHaveLength(1)
  })

  it('cannot be started again from the lock screen or a headset after the x', async () => {
    render(<App />)
    await start()
    await userEvent.click(x())
    expect(audio()).not.toHaveAttribute('src')
    pause.mockClear()
    // Safari calls play() on the element itself when the page has no handler.
    act(() => void audio().play())
    expect(pause.mock.contexts).toContain(audio())
  })

  it('keeps the place in the podcast, so the box comes back as the player and play goes on from there', async () => {
    render(<App />)
    await start()
    audio().currentTime = 200
    fireEvent.timeUpdate(audio())
    await userEvent.click(x())
    await userEvent.click(back())
    expect(elapsed()).toBe('3:20')
    expect(toggle()).toHaveAccessibleName(podcast.play)
    await userEvent.click(toggle())
    expect(audio().currentTime).toBe(200)
    expect(mediaSession.metadata?.title).toBe(podcast.title)
  })

  it('stays, playing, when the phone is turned on its side and the screen is wide', async () => {
    const { rerender } = render(<App />)
    await start()
    screenIs(false)
    rerender(<App />)
    expect(box()).toBeInTheDocument()
    expect(audio()).toHaveAttribute('src', podcast.src)
  })

  it('works when the browser refuses storage: the box shows, the x closes it, the line brings it back', async () => {
    storage(true)
    render(<App />)
    expect(box()).toBeInTheDocument()
    await userEvent.click(x())
    expect(box()).toBeNull()
    await userEvent.click(back())
    expect(box()).toBeInTheDocument()
  })

  it('counts the box being there, a play, the x and the way back', async () => {
    const capture = vi.fn()
    const posthog = vi.spyOn(posthogReact, 'usePostHog').mockReturnValue({ capture } as unknown as ReturnType<typeof posthogReact.usePostHog>)
    render(<App />)
    expect(capture.mock.calls.filter(([name]) => name === 'podcast_box_shown')).toHaveLength(1)
    await start()
    expect(capture).toHaveBeenCalledWith('podcast_play', expect.objectContaining({ src: podcast.src }))
    await userEvent.click(x())
    expect(capture).toHaveBeenCalledWith('podcast_box_closed', expect.objectContaining({ playing: true }))
    await userEvent.click(back())
    expect(capture).toHaveBeenCalledWith('podcast_box_reopened', expect.anything())
    expect(capture.mock.calls.filter(([name]) => name === 'podcast_box_shown')).toHaveLength(1)
    posthog.mockRestore()
  })
})

/** The phone's share menu. Without it the test browser has none, like an older one. */
const shareMenu = (answer: () => Promise<void>) => {
  const share = vi.fn(answer)
  Object.defineProperty(navigator, 'share', { configurable: true, value: share })
  return share
}
const refusal = (name: string) => () => Promise.reject(new DOMException('no', name))
const clipboard = (writeText: () => Promise<void>) => {
  const copy = vi.fn(writeText)
  // After the render: userEvent brings its own clipboard.
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: copy } })
  return copy
}
const save = () => fireEvent.click(screen.getByTestId('podcast-save'))

describe('Save on the podcast', () => {
  it('opens the share menu with the link that never changes, before the podcast has played', async () => {
    const share = shareMenu(() => Promise.resolve())
    render(<App />)
    expect(screen.getByTestId('podcast-save')).toHaveTextContent('Save')
    expect(screen.getByTestId('podcast-save')).toHaveAccessibleName(podcast.saveName)
    await act(async () => save())
    expect(share).toHaveBeenCalledExactlyOnceWith({ title: podcast.title, url: 'https://www.timetobuild.ai/listen' })
    expect(play).not.toHaveBeenCalled()
    expect(screen.getByTestId('podcast')).toHaveTextContent(podcast.invite)
  })

  it('is there while it plays too, and the sound goes on', async () => {
    const share = shareMenu(() => Promise.resolve())
    render(<App />)
    await start()
    await act(async () => save())
    expect(share).toHaveBeenCalledTimes(1)
    expect(pause).not.toHaveBeenCalled()
    expect(toggle()).toHaveAccessibleName(podcast.pause)
  })

  it('says nothing and copies nothing when the reader closes the menu again', async () => {
    shareMenu(refusal('AbortError'))
    render(<App />)
    const copy = clipboard(() => Promise.resolve())
    await act(async () => save())
    expect(copy).not.toHaveBeenCalled()
    expect(screen.getByTestId('podcast')).toHaveTextContent(podcast.invite)
  })

  it('copies the link where there is no share menu, says so, and then shows the usual line again', async () => {
    vi.useFakeTimers()
    try {
      render(<App />)
      const copy = clipboard(() => Promise.resolve())
      await act(async () => save())
      expect(copy).toHaveBeenCalledWith(podcast.page)
      expect(screen.getByRole('status')).toHaveTextContent(podcast.copied)
      act(() => void vi.advanceTimersByTime(7000))
      expect(screen.getByTestId('podcast')).toHaveTextContent(podcast.invite)
    } finally {
      vi.useRealTimers()
    }
  })

  it('copies it too when a built-in browser refuses to open the menu, and shows the address when copying is refused as well', async () => {
    shareMenu(refusal('NotAllowedError'))
    render(<App />)
    clipboard(() => Promise.resolve())
    await act(async () => save())
    expect(screen.getByRole('status')).toHaveTextContent(podcast.copied)
    clipboard(refusal('NotAllowedError'))
    await act(async () => save())
    expect(screen.getByRole('status')).toHaveTextContent(podcast.address)
  })

  it('answers also when the podcast did not load, and play takes the answer away again', async () => {
    render(<App />)
    await start()
    Object.defineProperty(audio(), 'error', { configurable: true, value: { code: 4 } })
    fireEvent.error(audio())
    clipboard(refusal('NotAllowedError'))
    await act(async () => save())
    expect(screen.getByRole('status')).toHaveTextContent(podcast.address)
    fireEvent.click(toggle())
    expect(screen.getByRole('status')).not.toHaveTextContent(podcast.address)
  })

  it('counts what came of it', async () => {
    const capture = vi.fn()
    const posthog = vi.spyOn(posthogReact, 'usePostHog').mockReturnValue({ capture } as unknown as ReturnType<typeof posthogReact.usePostHog>)
    shareMenu(() => Promise.resolve())
    render(<App />)
    await act(async () => save())
    expect(capture).toHaveBeenCalledWith('podcast_save', expect.objectContaining({ how: 'shared' }))
    posthog.mockRestore()
  })
})

describe('/listen, the page a saved link opens', () => {
  it.each([['a phone', true], ['a computer', false]])('has the whole player on %s, with no x, and asks for nothing before play', async (_, phone) => {
    screenIs(phone)
    render(<Listen />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The short version.')
    expect(audio()).not.toHaveAttribute('src')
    expect(screen.queryByTestId('podcast-close')).toBeNull()
    await start()
    // The address is the same for good. What it plays is whatever the podcast is today.
    expect(audio()).toHaveAttribute('src', podcast.src)
    expect(toggle()).toHaveAccessibleName(podcast.pause)
  })

  it('opens also for somebody who closed the box on the front page', () => {
    kept['ttb-podcast-player'] = 'closed'
    render(<Listen />)
    expect(toggle()).toBeInTheDocument()
  })

  it('starts from where the listener put the bar before pressing play', async () => {
    render(<Listen />)
    fireEvent.change(screen.getByRole('slider', { name: podcast.position }), { target: { value: '120' } })
    await userEvent.click(screen.getByRole('button', { name: podcast.forward }))
    expect(elapsed()).toBe('2:15')
    await start()
    expect(audio().currentTime).toBe(135)
  })

  it('has the newest file as a download, and the way to the whole page', () => {
    render(<Listen />)
    expect(screen.getByRole('link', { name: podcast.listenPage.download })).toHaveAttribute('href', expect.stringContaining(`${podcast.src}?download=`))
    expect(screen.getByRole('link', { name: new RegExp(podcast.listenPage.read) })).toHaveAttribute('href', '/')
  })
})

describe('The two links under the footer: the podcast, and the types of projects', () => {
  const link = () => screen.getByTestId('projects-link') as HTMLAnchorElement
  const follows = (first: Element, second: Element) => Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING)

  it('shows the projects link at every width, as a normal link in the same tab, with a drawing', () => {
    for (const phone of [true, false]) {
      screenIs(phone)
      render(<App />)
      expect(link()).toHaveTextContent('Types of projects that Time To Build engages with')
      expect(link()).toHaveTextContent(projects.link)
      expect(link().getAttribute('href')).toBe('/projects')
      expect(link().hasAttribute('target')).toBe(false)
      expect(link().querySelector('svg[aria-hidden="true"]')).not.toBeNull()
      expect(follows(document.querySelector('footer')!, link())).toBe(true)
      cleanup()
    }
  })

  it('keeps the podcast off wide screens: there the projects link stands alone', () => {
    screenIs(false)
    render(<App />)
    expect(screen.getByTestId('more-links').querySelectorAll('a, button')).toHaveLength(1)
    expect(screen.queryByTestId('podcast-back')).toBeNull()
  })

  it('stands above the empty room while the box is open, so it scrolls clear of the box', () => {
    render(<App />)
    expect(screen.queryByTestId('podcast-back')).toBeNull()
    expect(follows(link(), screen.getByTestId('podcast-room'))).toBe(true)
    expect(follows(link(), screen.getByTestId('podcast'))).toBe(true)
  })

  it('pairs with the podcast link once the box is closed: podcast first, projects under it, each with its own drawing', async () => {
    render(<App />)
    await userEvent.click(screen.getByTestId('podcast-close'))
    const back = screen.getByTestId('podcast-back')
    const pair = screen.getByTestId('more-links')
    expect([...pair.querySelectorAll('a, button')]).toEqual([back, link()])
    expect(back.querySelector('svg[aria-hidden="true"]')).not.toBeNull()
    expect(back.querySelector('svg')!.innerHTML).not.toBe(link().querySelector('svg')!.innerHTML)
    expect(back).toHaveTextContent(podcast.bringBack)
    // The same link element before and after: closing the box does not move the reader's place.
    await userEvent.click(back)
    expect(link()).toBeInTheDocument()
  })

  it('counts a click on the projects link', async () => {
    const capture = vi.fn()
    const posthog = vi.spyOn(posthogReact, 'usePostHog').mockReturnValue({ capture } as unknown as ReturnType<typeof posthogReact.usePostHog>)
    render(<App />)
    link().addEventListener('click', (event) => event.preventDefault())
    await userEvent.click(link())
    expect(capture).toHaveBeenCalledWith('projects_link_click', expect.objectContaining({ location: 'under_footer' }))
    posthog.mockRestore()
  })

  it('reaches the projects site on the live address, front page and everything under it', () => {
    const { rewrites, trailingSlash } = JSON.parse(readFileSync('vercel.json', 'utf8'))
    expect(trailingSlash).toBe(false)
    expect(rewrites).toContainEqual({ source: '/projects', destination: 'https://ttb-portfolio.vercel.app/projects' })
    expect(rewrites).toContainEqual({ source: '/projects/:path*', destination: 'https://ttb-portfolio.vercel.app/projects/:path*' })
  })
})
