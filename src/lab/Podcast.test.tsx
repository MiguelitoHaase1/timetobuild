import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { act, fireEvent, render, screen } from '@/test/test-utils'
import App from '@/App'
import { podcast } from '@/content'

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

/** Catches the watcher on the player (the page has others, for the sections), and returns a way to scroll it out of view. */
const watchScrolling = () => {
  let report: (entries: { isIntersecting: boolean }[]) => void = () => {}
  vi.stubGlobal('IntersectionObserver', class {
    constructor(private callback: typeof report) {}
    observe(target: Element) { if (target.getAttribute('data-testid') === 'podcast') report = this.callback }
    disconnect() {}
    unobserve() {}
  })
  return (away: boolean) => act(() => report([{ isIntersecting: !away }]))
}

beforeEach(() => {
  HTMLMediaElement.prototype.play = play
  HTMLMediaElement.prototype.pause = pause
  HTMLMediaElement.prototype.load = load
  mediaSession.metadata = null
  vi.stubGlobal('MediaMetadata', class { constructor(init: object) { Object.assign(this, init) } })
  Object.defineProperty(navigator, 'mediaSession', { configurable: true, value: mediaSession })
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
  Reflect.deleteProperty(navigator, 'mediaSession')
})

describe('The podcast after the Shakespeare quote', () => {
  it('says what it is in Michael’s words, with the length from the content file, right after the quote', () => {
    render(<App />)
    const box = screen.getByTestId('podcast')
    for (const line of [podcast.invite, podcast.offer, podcast.otherwise, podcast.length]) expect(box).toHaveTextContent(line)
    expect(box).toHaveTextContent('7-minute podcast')
    // When it fits: four drawings, in this order, each with a word. They are a list to read, with nothing to press.
    const moments = screen.getByTestId('podcast-moments')
    expect([...moments.querySelectorAll('li')].map((item) => item.textContent)).toEqual(['Driving', 'Walking', 'Cycling', 'Cooking'])
    expect(moments.querySelectorAll('svg')).toHaveLength(4)
    expect(moments.querySelector('button, a')).toBeNull()
    expect(moments.compareDocumentPosition(screen.getByText(podcast.invite)) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(podcast.length).toBe(`${Math.floor(podcast.seconds / 60)}:${String(podcast.seconds % 60).padStart(2, '0')}`)
    expect(screen.getByTestId('hero-quote').compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByTestId('hero-quote').closest('section')).toBe(box.closest('section'))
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

  it('offers a small pause in the corner once the player has scrolled away, and only while it plays', async () => {
    const scrollAway = watchScrolling()
    render(<App />)
    scrollAway(true)
    expect(screen.queryByTestId('podcast-corner')).toBeNull()

    scrollAway(false)
    await start()
    expect(screen.queryByTestId('podcast-corner')).toBeNull()
    scrollAway(true)
    const corner = screen.getByTestId('podcast-corner')
    expect(corner).toHaveAccessibleName(`${podcast.pause}: ${podcast.title}`)

    await userEvent.click(corner)
    expect(toggle()).toHaveAccessibleName(podcast.play)
    expect(screen.getByTestId('podcast-corner')).toHaveAccessibleName(`${podcast.play}: ${podcast.title}`)
    scrollAway(false)
    expect(screen.queryByTestId('podcast-corner')).toBeNull()
  })

  it('keeps the same corner button, and the focus on it, while the sound is on its way back', async () => {
    const scrollAway = watchScrolling()
    render(<App />)
    await start()
    scrollAway(true)
    const corner = screen.getByTestId('podcast-corner')
    await userEvent.click(corner)
    // A real browser says "play" a moment later, and here it hasn't yet.
    play.mockImplementationOnce(() => new Promise(() => {}))
    await userEvent.click(corner)
    expect(screen.getByTestId('podcast-corner')).toBe(corner)
    expect(corner).toHaveFocus()
  })

  it('says in the corner that the sound stopped when the connection drops, and carries on from the same place', async () => {
    const scrollAway = watchScrolling()
    render(<App />)
    await start()
    scrollAway(true)
    audio().currentTime = 200
    fireEvent.timeUpdate(audio())
    Object.defineProperty(audio(), 'error', { configurable: true, value: { code: 2 } })
    audio().currentTime = 0 // some browsers forget
    fireEvent.error(audio())
    const corner = screen.getByTestId('podcast-corner')
    expect(corner).toHaveTextContent(podcast.failedShort)
    expect(corner).toHaveAccessibleName(podcast.failed)
    await userEvent.click(corner)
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
