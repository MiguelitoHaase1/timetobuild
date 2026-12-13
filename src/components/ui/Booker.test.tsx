import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useState } from 'react'
import userEvent from '@testing-library/user-event'
import { act, fireEvent, render, screen, within } from '@/test/test-utils'
import { Booker } from './Booker'
import type { CallLength } from '@/lib/booking'

// Copenhagen is an hour ahead of UTC in December.
const OPEN: Record<string, string[]> = {
  '15': ['2026-12-14T09:00:00.000Z', '2026-12-14T09:30:00.000Z', '2026-12-15T12:15:00.000Z'],
  '45': ['2026-12-16T13:00:00.000Z'],
}
let answer: { status?: number; body: unknown }
let posts: Record<string, unknown>[]
const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
  if (url === '/api/booking/book') {
    posts.push(JSON.parse(init?.body as string))
    return Response.json(answer.body, { status: answer.status ?? 200 })
  }
  const minutes = new URL(url, 'https://x.test').searchParams.get('duration') as string
  return Response.json({ slots: OPEN[minutes] ?? [], error: false })
})

beforeEach(() => {
  answer = { body: { booked: true, reason: '' } }
  posts = []
  fetchMock.mockClear()
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => vi.unstubAllGlobals())

/** The page keeps the length of the call, in its address. */
function Page({ onFilling }: { onFilling: (filling: boolean) => void }) {
  const [minutes, setMinutes] = useState<CallLength>(15)
  return (
    <>
      <button onClick={() => setMinutes(45)}>The address changes</button>
      <Booker minutes={minutes} onMinutes={setMinutes} onFilling={onFilling} />
    </>
  )
}
const open = () => {
  const onFilling = vi.fn()
  render(<Page onFilling={onFilling} />)
  return onFilling
}
const pickFirst = async () => {
  open()
  await userEvent.click(await screen.findByRole('button', { name: '10:00 to 10:15' }))
}
const confirm = () => userEvent.click(screen.getByRole('button', { name: 'Confirm the meeting' }))

describe('Booker', () => {
  it('starts at 15 minutes and shows the open times per day, in Copenhagen time', async () => {
    open()
    expect(screen.getByRole('radio', { name: '15 min' })).toBeChecked()
    expect(screen.getAllByRole('radio').map((radio) => radio.parentElement?.textContent)).toEqual(['15 min', '30 min', '45 min', '60 min'])
    const days = within(await screen.findByRole('group', { name: 'Day' })).getAllByRole('button')
    expect(days.map((day) => day.textContent)).toEqual(['Mon 14 Dec', 'Tue 15 Dec'])
    expect(screen.getByRole('button', { name: '10:30 to 10:45' })).toBeInTheDocument()
    await userEvent.click(days[1])
    expect(screen.getByRole('button', { name: '13:15 to 13:30' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '10:30 to 10:45' })).not.toBeInTheDocument()
  })

  it('asks for new times when the length changes, and books that length', async () => {
    open()
    await userEvent.click(screen.getByRole('radio', { name: '45 min' }))
    await userEvent.click(await screen.findByRole('button', { name: '14:00 to 14:45' }))
    await userEvent.type(screen.getByLabelText('Your email'), 'alex@example.com')
    await confirm()
    expect(await screen.findByText("You're booked")).toBeInTheDocument()
    expect(posts).toEqual([{ start: '2026-12-16T13:00:00.000Z', duration: 45, email: 'alex@example.com', note: '', location: '' }])
  })

  it('books the length the time was picked for, also when Back changes the address under the form', async () => {
    await pickFirst()
    await userEvent.click(screen.getByRole('button', { name: 'The address changes' }))
    expect(screen.getByRole('heading', { name: 'Monday 14 December, 10:00–10:15' })).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Your email'), 'alex@example.com')
    await confirm()
    expect(posts).toEqual([expect.objectContaining({ start: '2026-12-14T09:00:00.000Z', duration: 15 })])
  })

  it('ignores a slow answer for a length that is no longer chosen', async () => {
    let answerFirst: (response: Response) => void = () => {}
    fetchMock.mockImplementationOnce(() => new Promise<Response>((resolve) => (answerFirst = resolve)))
    open()
    await userEvent.click(screen.getByRole('radio', { name: '45 min' }))
    await screen.findByRole('button', { name: '14:00 to 14:45' })
    await act(async () => answerFirst(Response.json({ slots: OPEN['15'], error: false })))
    expect(screen.getByRole('button', { name: '14:00 to 14:45' })).toBeInTheDocument()
  })

  it('books a Google Meet by default and tells you where the invitation goes', async () => {
    await pickFirst()
    expect(screen.getByRole('radio', { name: 'Google Meet' })).toBeChecked()
    expect(screen.queryByLabelText('The place')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Your email')).toHaveFocus()
    await userEvent.type(screen.getByLabelText('Your email'), ' alex@example.com ')
    await userEvent.type(screen.getByLabelText(/What do you want to talk about/), 'Discovery')
    await confirm()
    const done = await screen.findByRole('status')
    expect(done).toHaveTextContent('Monday 14 December, 10:00–10:15')
    expect(done).toHaveTextContent('Google Meet')
    expect(done).toHaveTextContent('on its way to alex@example.com')
    // PostHog leaves anything with this class out of the session recordings.
    expect(within(done).getByText(/alex@example.com/)).toHaveClass('ph-no-capture')
    expect(posts).toEqual([{ start: '2026-12-14T09:00:00.000Z', duration: 15, email: 'alex@example.com', note: 'Discovery', location: '' }])
  })

  it('takes your own place instead, and drops it again if you go back to Google Meet', async () => {
    await pickFirst()
    await userEvent.type(screen.getByLabelText('Your email'), 'alex@example.com')
    await userEvent.click(screen.getByRole('radio', { name: 'Another place' }))
    await confirm()
    expect(screen.getByRole('alert')).toHaveTextContent('Add the place')
    expect(posts).toEqual([])
    await userEvent.type(screen.getByLabelText('The place'), 'Borgergade 10')
    answer = { body: { booked: false, reason: 'error' } }
    await confirm()
    expect(await screen.findByRole('alert')).toHaveTextContent("That didn't go through")
    expect(posts[0]).toMatchObject({ location: 'Borgergade 10' })
    await userEvent.click(screen.getByRole('radio', { name: 'Google Meet' }))
    await confirm()
    expect(posts[1]).toMatchObject({ location: '' })
  })

  it('keeps what a guest writes out of the session recordings', async () => {
    await pickFirst()
    await userEvent.click(screen.getByRole('radio', { name: 'Another place' }))
    for (const field of screen.getAllByRole('textbox')) expect(field).toHaveClass('ph-no-capture')
    expect(screen.getAllByRole('textbox')).toHaveLength(3)
  })

  it('stays put while the booking is on its way, then confirms the time that was sent', async () => {
    const onFilling = open()
    await userEvent.click(await screen.findByRole('button', { name: '10:00 to 10:15' }))
    await userEvent.type(screen.getByLabelText('Your email'), 'alex@example.com')
    let reply: (response: Response) => void = () => {}
    fetchMock.mockImplementationOnce(() => new Promise<Response>((resolve) => (reply = resolve)))
    const before = fetchMock.mock.calls.length
    /** True when the browser asks before it leaves the page. */
    const asksToStay = () => !window.dispatchEvent(new Event('beforeunload', { cancelable: true }))
    expect(asksToStay()).toBe(false)
    await confirm()
    expect(screen.getByRole('button', { name: 'Booking…' })).toHaveFocus()
    expect(asksToStay()).toBe(true)
    await userEvent.click(screen.getByRole('button', { name: 'Booking…' }))
    await userEvent.click(screen.getByRole('button', { name: /Other times/ }))
    await userEvent.type(screen.getByLabelText('Your email'), '.changed')
    expect(onFilling).toHaveBeenLastCalledWith(true)
    expect(fetchMock.mock.calls).toHaveLength(before + 1)
    await act(async () => reply(Response.json({ booked: true, reason: '' })))
    expect(screen.getByRole('status')).toHaveTextContent('Monday 14 December, 10:00–10:15')
    expect(screen.getByRole('status')).toHaveTextContent('to alex@example.com.')
    expect(onFilling).toHaveBeenLastCalledWith(false)
    expect(asksToStay()).toBe(false)
  })

  it('warns that you may be booked already when no answer comes back', async () => {
    await pickFirst()
    await userEvent.type(screen.getByLabelText('Your email'), 'alex@example.com')
    fetchMock.mockImplementationOnce(() => Promise.reject(new TypeError('Failed to fetch')))
    await confirm()
    expect(await screen.findByRole('alert')).toHaveTextContent('you may be booked already')
  })

  it('points at the email address when the calendar refuses it', async () => {
    answer = { status: 400, body: { booked: false, reason: 'invalid' } }
    await pickFirst()
    await userEvent.type(screen.getByLabelText('Your email'), 'anna@firma.dk.')
    await confirm()
    expect(await screen.findByRole('alert')).toHaveTextContent('Check your email address')
  })

  it('asks for an email before it sends anything', async () => {
    await pickFirst()
    await confirm()
    expect(screen.getByRole('alert')).toHaveTextContent('Add your email')
    expect(posts).toEqual([])
  })

  it('goes back to fresh times when the time was just taken, and keeps what you wrote', async () => {
    answer = { body: { booked: false, reason: 'unavailable' } }
    await pickFirst()
    await userEvent.type(screen.getByLabelText('Your email'), 'alex@example.com')
    await confirm()
    expect(await screen.findByRole('alert')).toHaveTextContent('That time was just taken')
    expect(fetchMock.mock.calls.filter(([url]) => url.includes('/slots'))).toHaveLength(2)
    await userEvent.click(await screen.findByRole('button', { name: '10:30 to 10:45' }))
    expect(screen.getByLabelText('Your email')).toHaveValue('alex@example.com')
  })

  it('never calls a broken calendar "no open times", and can try again', async () => {
    fetchMock.mockImplementationOnce(async () => Response.json({ slots: [], error: true }))
    open()
    expect(await screen.findByRole('alert')).toHaveTextContent("I can't reach my calendar")
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByRole('button', { name: '10:00 to 10:15' })).toBeInTheDocument()
  })

  it('says so when a length has no open times', async () => {
    open()
    await userEvent.click(screen.getByRole('radio', { name: '60 min' }))
    expect(await screen.findByText(/No open times for 60 minutes/)).toBeInTheDocument()
  })

  it('adds what you say to what you typed, while the button is held', async () => {
    let heard: { onresult: (event: unknown) => void; onend: () => void } | undefined
    class FakeRecognition {
      constructor() {
        heard = this as never
      }
      start() {}
      stop() {
        ;(this as unknown as { onend: () => void }).onend()
      }
      abort() {}
    }
    vi.stubGlobal('SpeechRecognition', FakeRecognition)
    await pickFirst()
    const note = screen.getByLabelText(/What do you want to talk about/)
    await userEvent.type(note, 'Alex, CPO.')
    const talk = screen.getByRole('button', { name: 'Hold to talk' })
    // jsdom has no pointer events; the space bar takes the same road.
    fireEvent.keyDown(talk, { key: ' ' })
    expect(screen.getByRole('button', { name: 'Confirm the meeting' })).toHaveAttribute('aria-disabled', 'true')
    act(() => heard?.onresult({ results: [[{ transcript: 'We ship fast' }]] }))
    fireEvent.keyUp(talk, { key: ' ' })
    expect(note).toHaveValue('Alex, CPO. We ship fast')
    expect(screen.getByRole('button', { name: 'Confirm the meeting' })).toHaveAttribute('aria-disabled', 'false')
  })
})
