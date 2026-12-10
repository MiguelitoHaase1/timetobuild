import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import ImproveApp from './ImproveApp'
import { GOOGLE_CLIENT_ID } from './core'

const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '')
const token = `${b64({ alg: 'RS256' })}.${b64({ aud: GOOGLE_CLIENT_ID, email: 'me@x.y', exp: Math.floor(Date.now() / 1000) + 3600 })}.sig`

// Node's own experimental localStorage shadows jsdom's here, without clear().
function memoryStorage(): Storage {
  const m = new Map<string, string>()
  return {
    get length() { return m.size },
    clear: () => m.clear(),
    getItem: (k) => m.get(k) ?? null,
    key: (i) => [...m.keys()][i] ?? null,
    removeItem: (k) => void m.delete(k),
    setItem: (k, v) => void m.set(k, String(v)),
  }
}

beforeEach(() => {
  vi.stubGlobal('localStorage', memoryStorage())
  localStorage.setItem('improve.idToken', token)
})
afterEach(() => vi.unstubAllGlobals())

function page() {
  const r = render(
    <>
      <main>
        <a href="/elsewhere">
          <h2 data-src="src/components/sections/Hero.tsx:20">Old headline</h2>
        </a>
      </main>
      <ImproveApp onExit={() => {}} />
    </>,
  )
  // Signed in, the overlay starts as a small pill. Open the panel.
  const pill = screen.queryByText(/✎ Improve/)
  if (pill) fireEvent.click(pill)
  return r
}

it('selecting swallows the tap, so the link under it does not fire', () => {
  page()
  fireEvent.click(screen.getByText('Select an element'))
  const h2 = screen.getByText('Old headline')
  const ev = new MouseEvent('click', { bubbles: true, cancelable: true })
  act(() => {
    h2.dispatchEvent(ev)
  })
  expect(ev.defaultPrevented).toBe(true)
  expect(screen.getByText('h2 · Old headline')).toBeInTheDocument()
})

it('an inline text edit becomes a before/after item', () => {
  page()
  fireEvent.click(screen.getByText('Select an element'))
  const h2 = screen.getByText('Old headline')
  act(() => {
    h2.click()
  })
  fireEvent.click(screen.getByText('Edit text'))
  expect(h2.getAttribute('contenteditable')).toBe('true')
  h2.textContent = 'New headline'
  fireEvent.click(screen.getByText('Done'))
  expect(h2.hasAttribute('contenteditable')).toBe(false)
  const saved = JSON.parse(localStorage.getItem('improve.items')!)
  expect(saved[0]).toMatchObject({ kind: 'text', before: 'Old headline', after: 'New headline' })
  expect(saved[0].target.src).toBe('src/components/sections/Hero.tsx:20')
})

it('a prompt is queued and Send posts the batch with the token', async () => {
  const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 201 }))
  vi.stubGlobal('fetch', fetchMock)
  page()
  fireEvent.click(screen.getByText('Select an element'))
  act(() => {
    screen.getByText('Old headline').click()
  })
  fireEvent.change(screen.getByPlaceholderText(/describe the change/), { target: { value: 'make it punchier' } })
  fireEvent.click(screen.getByText('Add to list'))
  await act(async () => {
    fireEvent.click(screen.getByText('Send 1 to Claude'))
  })
  const [url, init] = fetchMock.mock.calls[0]
  expect(url).toContain('/rest/v1/improve_requests')
  const body = JSON.parse(init.body)
  expect(body.id_token).toBe(token)
  expect(body.items[0]).toMatchObject({ kind: 'prompt', prompt: 'make it punchier' })
  expect(screen.getByText('Sent to Claude')).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('improve.items')!)).toEqual([])
})

it('a failed send keeps the batch and shows the error', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('boom', { status: 500 })))
  localStorage.setItem('improve.items', JSON.stringify([{ kind: 'prompt', target: { tag: 'p', text: 'x', src: null, section: null, path: 'p', html: '' }, prompt: 'y' }]))
  page()
  await act(async () => {
    fireEvent.click(screen.getByText('Send 1 to Claude'))
  })
  expect(screen.getByText(/Send failed \(500\)/)).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('improve.items')!)).toHaveLength(1)
})

it('without a valid login it shows the sign-in sheet, not the editor', () => {
  localStorage.removeItem('improve.idToken')
  page()
  expect(screen.getByText('Improve mode')).toBeInTheDocument()
  expect(screen.queryByText('Select an element')).not.toBeInTheDocument()
})

it('Send with a login that ran out keeps the batch and asks to sign in again', async () => {
  const fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
  localStorage.setItem('improve.items', JSON.stringify([{ kind: 'prompt', target: { tag: 'p', text: 'x', src: null, section: null, path: 'p', html: '' }, prompt: 'y' }]))
  const now = Date.now()
  page()
  const spy = vi.spyOn(Date, 'now').mockReturnValue(now + 2 * 3600 * 1000)
  await act(async () => {
    fireEvent.click(screen.getByText('Send 1 to Claude'))
  })
  spy.mockRestore()
  expect(fetchMock).not.toHaveBeenCalled()
  expect(screen.getByText('Sign in again')).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('improve.items')!)).toHaveLength(1)
})

it('closing the overlay mid-edit leaves the page element not editable', () => {
  const { unmount } = page()
  fireEvent.click(screen.getByText('Select an element'))
  const h2 = screen.getByText('Old headline')
  act(() => {
    h2.click()
  })
  fireEvent.click(screen.getByText('Edit text'))
  expect(h2.getAttribute('contenteditable')).toBe('true')
  unmount()
  expect(h2.hasAttribute('contenteditable')).toBe(false)
})

it('typing a space in text inside a button adds a space and never presses the button', () => {
  const pressed = vi.fn()
  render(
    <>
      <button onClick={pressed} onKeyDown={pressed}>
        <span>Why now</span>
      </button>
      <ImproveApp onExit={() => {}} />
    </>,
  )
  fireEvent.click(screen.getByText(/✎ Improve/))
  fireEvent.click(screen.getByText('Select an element'))
  const span = screen.getByText('Why now')
  act(() => {
    span.click()
  })
  fireEvent.click(screen.getByText('Edit text'))
  // Caret at the end of the text, as after a tap.
  const range = document.createRange()
  range.setStart(span.firstChild!, 'Why now'.length)
  range.collapse(true)
  window.getSelection()!.removeAllRanges()
  window.getSelection()!.addRange(range)

  const down = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true })
  span.dispatchEvent(down)
  span.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', bubbles: true, cancelable: true }))
  span.click() // what a browser fires on a button after space
  expect(down.defaultPrevented).toBe(true)
  expect(span.textContent).toBe('Why now ')
  expect(pressed).not.toHaveBeenCalled()
})

it('signed in, it starts as a small pill so the page stays visible', () => {
  render(<ImproveApp onExit={() => {}} />)
  expect(screen.getByText(/✎ Improve/)).toBeInTheDocument()
  expect(screen.queryByText('Improve this page')).not.toBeInTheDocument()
})

it('while editing, a tap elsewhere on the page opens nothing', () => {
  const opened = vi.fn()
  render(
    <>
      <article>
        <button onClick={opened}>Card title</button>
        <p>Card body text</p>
      </article>
      <ImproveApp onExit={() => {}} />
    </>,
  )
  fireEvent.click(screen.getByText(/✎ Improve/))
  fireEvent.click(screen.getByText('Select an element'))
  const p = screen.getByText('Card body text')
  act(() => {
    p.click()
  })
  fireEvent.click(screen.getByText('Edit text'))
  expect(p.style.zIndex).toBe('2147482000')
  act(() => {
    screen.getByText('Card title').click()
  })
  expect(opened).not.toHaveBeenCalled()
  fireEvent.click(screen.getByText('Done'))
  expect(p.style.zIndex).toBe('')
})
