// The #improve overlay. Phone first: a pill bottom-right, a bottom sheet, and a
// tap-to-select mode that swallows taps so links and modals don't fire.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  APP_ID,
  GOOGLE_CLIENT_ID,
  loginUrl,
  tokenFromMessage,
  buildRequest,
  checkToken,
  decodeJwt,
  describe,
  ancestors,
  isSelectable,
  label,
  pickTarget,
  sameText,
  type ImproveItem,
  type Target,
} from './core'
import { loadGoogle, sendRequest } from './net'

const TOKEN_KEY = 'improve.idToken'
const ITEMS_KEY = 'improve.items'

type Mode = 'idle' | 'panel' | 'select' | 'target' | 'editing' | 'sending' | 'sent'

function loadItems(): ImproveItem[] {
  try {
    return JSON.parse(localStorage.getItem(ITEMS_KEY) ?? '[]') as ImproveItem[]
  } catch {
    return []
  }
}

// Types text at the caret ourselves, for keys whose default we had to cancel.
// execCommand keeps the browser's undo; the Range path covers where it's gone.
function insertAtCaret(text: string) {
  if (document.execCommand?.('insertText', false, text)) return
  const sel = window.getSelection()
  if (!sel || sel.rangeCount === 0) return
  const range = sel.getRangeAt(0)
  range.deleteContents()
  const node = document.createTextNode(text)
  range.insertNode(node)
  range.setStartAfter(node)
  range.collapse(true)
  sel.removeAllRanges()
  sel.addRange(range)
}

// innerText keeps line breaks the way the reader sees them; jsdom lacks it.
const textOf = (el: HTMLElement) => el.innerText ?? el.textContent ?? ''

const btn =
  'rounded-full px-4 py-2.5 text-[15px] font-medium transition active:scale-[0.98] disabled:opacity-40'
const primary = `${btn} bg-[#D97757] text-white`
const ghost = `${btn} border border-black/15 bg-white text-[#141413]`

// hub set: the drop-in overlay on another site. Sign-in then happens in a
// popup on the hub (timetobuild.ai), the one origin Google trusts.
export default function ImproveApp({
  onExit,
  app = APP_ID,
  hub,
}: {
  onExit: () => void
  app?: string
  hub?: string
}) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY))
  const [items, setItems] = useState<ImproveItem[]>(loadItems)
  // Start small: signed in, you get just the pill and the page stays visible.
  // Not signed in, the sign-in sheet shows straight away.
  const [mode, setMode] = useState<Mode>(() =>
    checkToken(localStorage.getItem(TOKEN_KEY), Date.now()) === 'ok' ? 'idle' : 'panel',
  )
  const [target, setTarget] = useState<{ el: Element; info: Target } | null>(null)
  const [prompt, setPrompt] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [, setTick] = useState(0)
  const beforeText = useRef('')

  const tokenState = checkToken(token, Date.now())
  const who = token ? decodeJwt(token) : null

  useEffect(() => localStorage.setItem(ITEMS_KEY, JSON.stringify(items)), [items])

  const saveToken = useCallback((t: string | null) => {
    if (t) localStorage.setItem(TOKEN_KEY, t)
    else localStorage.removeItem(TOKEN_KEY)
    setToken(t)
  }, [])

  // Select mode: the first tap anywhere on the page picks an element.
  useEffect(() => {
    if (mode !== 'select') return
    const onTap = (e: MouseEvent) => {
      // Everything under the finger, top first, so a glow layered over the
      // copy doesn't win. jsdom has no elementsFromPoint; walk up instead.
      const stack = document.elementsFromPoint?.(e.clientX, e.clientY) ?? ancestors(e.target as Element | null)
      const el = pickTarget(stack, { x: e.clientX, y: e.clientY })
      if (!el) return
      e.preventDefault()
      e.stopPropagation()
      setTarget({ el, info: describe(el) })
      setPrompt('')
      setMode('target')
    }
    window.addEventListener('click', onTap, true)
    return () => window.removeEventListener('click', onTap, true)
  }, [mode])

  // Editing happens inside the live page, so the page's own buttons, links
  // and accordions must not react. A space typed into text inside a <button>
  // "clicks" it, and the section opened instead of getting a space (Michael,
  // 10 Dec). So while editing:
  //  - Space and Enter are typed by hand and their default (activation) is
  //    cancelled. Other keys type normally but don't reach the page's handlers.
  //  - Clicks on the edited element or anything around it do nothing.
  // The cleanup also ends editing, however we leave it (Done, ✕, unmount).
  useEffect(() => {
    if (mode !== 'editing' || !target) return
    const el = target.el as HTMLElement
    const inEdit = (e: Event) => el.contains(e.target as Node)
    const onKey = (e: KeyboardEvent) => {
      if (!inEdit(e)) return
      e.stopPropagation()
      if (e.key !== ' ' && e.key !== 'Enter') return
      e.preventDefault()
      if (e.type === 'keydown') insertAtCaret(e.key === ' ' ? ' ' : '\n')
    }
    // No click on the page does anything while editing; only the overlay's
    // own buttons work. A card's stretched ::after button would otherwise
    // catch the tap meant for placing the caret and open the card.
    const onClick = (e: Event) => {
      if ((e.target as Element).closest?.('[data-improve-ui]')) return
      e.preventDefault()
      e.stopPropagation()
    }
    // Lift the edited text above any layer stretched over it, so taps place
    // the caret in it. Restored on cleanup.
    const prev = { position: el.style.position, zIndex: el.style.zIndex }
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative'
    el.style.zIndex = '2147482000'
    const keyEvents = ['keydown', 'keypress', 'keyup'] as const
    keyEvents.forEach((k) => window.addEventListener(k, onKey, true))
    window.addEventListener('click', onClick, true)
    return () => {
      keyEvents.forEach((k) => window.removeEventListener(k, onKey, true))
      window.removeEventListener('click', onClick, true)
      el.removeAttribute('contenteditable')
      el.style.position = prev.position
      el.style.zIndex = prev.zIndex
    }
  }, [mode, target])

  // Keep the highlight box glued to the element while the page scrolls.
  // Only while the box is on screen: this re-renders every frame.
  const highlighted = !!target && (mode === 'target' || mode === 'editing')
  useLayoutEffect(() => {
    if (!highlighted) return
    let raf = 0
    const loop = () => {
      setTick((n) => n + 1)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [highlighted])

  const add = (item: ImproveItem) => {
    setItems((xs) => [...xs, item])
    setTarget(null)
    setPrompt('')
    setMode('panel')
  }

  const startEdit = () => {
    if (!target) return
    const el = target.el as HTMLElement
    beforeText.current = textOf(el)
    el.setAttribute('contenteditable', 'true')
    el.focus()
    setMode('editing')
  }

  const finishEdit = () => {
    if (!target) return
    const el = target.el as HTMLElement
    el.removeAttribute('contenteditable')
    const after = textOf(el)
    if (sameText(beforeText.current, after)) {
      setMode('target')
      return
    }
    add({ kind: 'text', target: target.info, before: beforeText.current.trim(), after: after.trim() })
  }

  const bigger = () => {
    const parent = target?.el.parentElement ?? null
    if (isSelectable(parent)) setTarget({ el: parent, info: describe(parent) })
  }

  const send = async () => {
    // The panel may have sat open past the login's life. Re-check now, so an
    // expired batch is never "sent" and then dropped by the poller.
    if (checkToken(token, Date.now()) !== 'ok') {
      setTick((n) => n + 1) // re-render: the sign-in sheet takes over, items stay
      return
    }
    if (!token) return
    setError(null)
    setMode('sending')
    try {
      const req = buildRequest(
        items,
        token,
        location.href,
        { w: innerWidth, h: innerHeight },
        navigator.userAgent,
        app,
      )
      await sendRequest(req)
      setItems([])
      setMode('sent')
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
      setMode('panel')
    }
  }

  const rect = target?.el.getBoundingClientRect()

  return (
    <div data-improve-ui className="font-sans text-[#141413]" style={{ position: 'relative', zIndex: 2147483000 }}>
      {rect && (mode === 'target' || mode === 'editing') && (
        <div
          aria-hidden
          className="pointer-events-none fixed rounded-md border-2 border-[#D97757] bg-[#D97757]/10"
          style={{ left: rect.left - 4, top: rect.top - 4, width: rect.width + 8, height: rect.height + 8, zIndex: 2147483000 }}
        />
      )}

      {mode === 'select' && (
        <Bar at="bottom">
          <span className="flex-1 text-[15px]">Tap what you want to change</span>
          <button className={ghost} onClick={() => setMode('panel')}>Cancel</button>
        </Bar>
      )}

      {mode === 'editing' && (
        <Bar at="top">
          <span className="flex-1 text-[15px]">Type in the page. Tap Done when ready.</span>
          <button className={primary} onClick={finishEdit}>Done</button>
        </Bar>
      )}

      {mode === 'idle' && (
        <button
          className="fixed bottom-4 right-4 rounded-full bg-[#D97757] px-3.5 py-2 text-[14px] font-medium text-white shadow-lg active:scale-[0.98]"
          style={{ zIndex: 2147483001 }}
          onClick={() => setMode('panel')}
        >
          ✎ Improve{items.length ? ` · ${items.length}` : ''}
        </button>
      )}

      {tokenState !== 'ok' && mode !== 'idle' && (
        <Sheet onClose={() => setMode('idle')}>
          <SignIn expired={tokenState === 'expired' && !!token} onToken={saveToken} onExit={onExit} hub={hub} />
        </Sheet>
      )}

      {tokenState === 'ok' && mode === 'panel' && (
        <Sheet onClose={() => setMode('idle')}>
          <h2 className="font-serif text-[18px]">Improve this page</h2>
          {items.length === 0 && (
            <p className="mt-0.5 text-[13px] text-black/60">Tap an element, then edit its text or say what should change.</p>
          )}
          {items.length > 0 && (
            <ul className="mt-3 max-h-[30vh] space-y-2 overflow-y-auto">
              {items.map((it, i) => (
                <li key={i} className="flex items-start gap-2 rounded-xl bg-[#F0EFEB] p-3 text-[14px]">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-black/50">{label(it.target)}</div>
                    <div className="mt-0.5 break-words">
                      {it.kind === 'text' ? `“${it.after.slice(0, 140)}”` : it.prompt}
                    </div>
                  </div>
                  <button
                    aria-label="Remove"
                    className="px-2 text-black/40"
                    onClick={() => setItems((xs) => xs.filter((_, j) => j !== i))}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
          {error && <p className="mt-3 rounded-lg bg-red-50 p-2 text-[14px] text-red-700">{error}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <button className={items.length ? ghost : primary} onClick={() => setMode('select')}>
              Select an element
            </button>
            {items.length > 0 && (
              <button className={primary} onClick={send}>
                Send {items.length} to Claude
              </button>
            )}
          </div>
          <div className="mt-3 flex justify-between text-[13px] text-black/45">
            <span className="truncate">{who?.email}</span>
            <button className="underline" onClick={onExit}>Leave improve mode</button>
          </div>
        </Sheet>
      )}

      {tokenState === 'ok' && mode === 'target' && target && (
        <Sheet onClose={() => { setTarget(null); setMode('panel') }}>
          <div className="truncate text-[13px] text-black/50">{label(target.info)}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {target.info.text && <button className={ghost} onClick={startEdit}>Edit text</button>}
            <button className={ghost} onClick={bigger}>Bigger area</button>
            <button className={ghost} onClick={() => setMode('select')}>Pick again</button>
          </div>
          <textarea
            className="mt-3 w-full rounded-xl border border-black/15 p-3 text-[16px]"
            rows={3}
            placeholder="Or describe the change, e.g. make this shorter and punchier"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button
            className={`${primary} mt-2 w-full`}
            disabled={!prompt.trim()}
            onClick={() => add({ kind: 'prompt', target: target.info, prompt: prompt.trim() })}
          >
            Add to list
          </button>
        </Sheet>
      )}

      {mode === 'sending' && (
        <Sheet>
          <p className="text-[16px]">Sending…</p>
        </Sheet>
      )}

      {mode === 'sent' && (
        <Sheet onClose={() => setMode('idle')}>
          <h2 className="font-serif text-[22px]">Sent to Claude</h2>
          <p className="mt-1 text-[15px] text-black/70">
            Claude is on it in the background. You get a Discord ping when the change is live.
          </p>
          <button className={`${primary} mt-4 w-full`} onClick={() => setMode('panel')}>Keep improving</button>
        </Sheet>
      )}
    </div>
  )
}

// Select mode sits at the bottom so the site header stays tappable. Editing
// sits at the top, because the phone keyboard covers the bottom.
function Bar({ children, at }: { children: React.ReactNode; at: 'top' | 'bottom' }) {
  return (
    <div
      className={`fixed inset-x-3 ${at === 'top' ? 'top-3' : 'bottom-[max(12px,env(safe-area-inset-bottom))]'} flex items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-xl ring-1 ring-black/10 backdrop-blur`}
      style={{ zIndex: 2147483001 }}
    >
      {children}
    </div>
  )
}

function Sheet({ children, onClose }: { children: React.ReactNode; onClose?: () => void }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 mx-auto max-w-lg rounded-t-2xl bg-[#FAF9F6] p-4 pb-[max(16px,env(safe-area-inset-bottom))] shadow-[0_-8px_40px_rgba(0,0,0,0.18)] ring-1 ring-black/10"
      style={{ zIndex: 2147483001 }}
    >
      {onClose && (
        <button aria-label="Close" className="absolute right-4 top-3 p-2 text-black/40" onClick={onClose}>
          ✕
        </button>
      )}
      {children}
    </div>
  )
}

function SignIn({
  expired,
  onToken,
  onExit,
  hub,
}: {
  expired: boolean
  onToken: (t: string) => void
  onExit: () => void
  hub?: string
}) {
  const slot = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)

  // Popup sign-in: the hub page posts the Google token back to this origin.
  useEffect(() => {
    if (!hub) return
    const onMessage = (e: MessageEvent) => {
      const t = tokenFromMessage(e, hub)
      if (t) onToken(t)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [hub, onToken])

  useEffect(() => {
    if (hub || !GOOGLE_CLIENT_ID) return
    let live = true
    loadGoogle()
      .then((g) => {
        if (!live || !slot.current) return
        g.initialize({ client_id: GOOGLE_CLIENT_ID, callback: (r) => onToken(r.credential), auto_select: true })
        g.renderButton(slot.current, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with' })
      })
      .catch((e: Error) => live && setError(e.message))
    return () => {
      live = false
    }
  }, [hub, onToken])

  const openPopup = () => {
    const w = hub && window.open(loginUrl(hub, location.origin), 'improve-login', 'popup,width=460,height=620')
    if (!w) setError('The sign-in window was blocked. Allow pop-ups for this site and try again.')
  }

  return (
    <div>
      <h2 className="font-serif text-[22px]">{expired ? 'Sign in again' : 'Improve mode'}</h2>
      <p className="mt-1 text-[14px] text-black/60">
        {expired ? 'Your login ran out. One tap and you are back.' : 'Sign in with Google to edit this page.'}
      </p>
      {hub ? (
        <button className={`${primary} mt-4`} onClick={openPopup}>
          Continue with Google
        </button>
      ) : (
        <div className="mt-4 min-h-[44px]" ref={slot} />
      )}
      {!hub && !GOOGLE_CLIENT_ID && (
        <p className="text-[14px] text-black/60">Google login isn't switched on for this site yet.</p>
      )}
      {import.meta.env.DEV && (
        <button
          className={`${ghost} mt-2`}
          onClick={() => onToken(devToken())}
        >
          Dev sign-in (local only)
        </button>
      )}
      {error && <p className="mt-2 text-[14px] text-red-700">{error}</p>}
      <button className="mt-4 block text-[13px] text-black/45 underline" onClick={onExit}>
        Leave improve mode
      </button>
    </div>
  )
}

// Unsigned, so the poller rejects it. Lets the overlay be clicked through locally.
function devToken(): string {
  const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '')
  return `${b64({ alg: 'none' })}.${b64({ aud: GOOGLE_CLIENT_ID, email: 'dev@localhost', exp: Math.floor(Date.now() / 1000) + 3600 })}.x`
}
