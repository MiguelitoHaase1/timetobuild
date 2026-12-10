// Pure logic for the #improve Easter egg. No React, no network: easy to test.

export const APP_ID = 'timetobuild'

// Public values. A Google client ID and a Supabase publishable key are meant to
// sit in browser code. The real gate is the poller on the Mac mini: it verifies
// the Google token with Google and checks the account against its own allowlist
// before anything reaches Claude. The browser never learns who is allowed.
export const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '146580154171-r9aqte17ar2uq3t8gdk4sr4jlrp6bd05.apps.googleusercontent.com'
export const SUPABASE_URL = 'https://xwxsrsybllifbivhgojl.supabase.co'
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_fcZRHJWzxFYrwfQVmTy0GQ_6DVu0Byk'

// The token must outlive the trip to the Mac mini (poller runs every 30s).
const MIN_TOKEN_LIFE_MS = 5 * 60 * 1000
const MAX_TEXT = 400
const MAX_HTML = 1500

// Where the shared sign-in page lives. Google trusts this one origin, so apps
// that load the drop-in overlay never need their own Google setup.
export const LOGIN_PATH = '/improve/login.html'

export function loginUrl(hub: string, pageOrigin: string): string {
  return `${hub}${LOGIN_PATH}?origin=${encodeURIComponent(pageOrigin)}`
}

// A message from the sign-in popup is trusted only if it comes from the hub
// and carries a token.
export function tokenFromMessage(e: { origin: string; data: unknown }, hub: string): string | null {
  if (e.origin !== hub) return null
  const d = e.data as { type?: unknown; token?: unknown } | null
  return d && d.type === 'improve-token' && typeof d.token === 'string' ? d.token : null
}

export function isImprovePath(pathname: string): boolean {
  return /^\/improve\/?$/i.test(pathname)
}

export function isImproveHash(hash: string): boolean {
  return hash.toLowerCase() === '#improve'
}

export interface TokenClaims {
  email?: string
  exp?: number
  aud?: string
  name?: string
}

export function decodeJwt(token: string): TokenClaims | null {
  const part = token.split('.')[1]
  if (!part) return null
  try {
    const bin = atob(part.replace(/-/g, '+').replace(/_/g, '/'))
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes)) as TokenClaims
  } catch {
    return null
  }
}

export type TokenCheck = 'ok' | 'expired' | 'invalid'

// Decides what the overlay shows. It is not a security check; the poller is.
export function checkToken(token: string | null, now: number, clientId = GOOGLE_CLIENT_ID): TokenCheck {
  if (!token) return 'invalid'
  const c = decodeJwt(token)
  if (!c || !c.exp || (clientId && c.aud !== clientId)) return 'invalid'
  if (c.exp * 1000 - now < MIN_TOKEN_LIFE_MS) return 'expired'
  return 'ok'
}

export interface Target {
  tag: string
  text: string
  src: string | null
  section: string | null
  path: string
  html: string
}

export type ImproveItem =
  | { kind: 'text'; target: Target; before: string; after: string }
  | { kind: 'prompt'; target: Target; prompt: string }

function clip(s: string, n: number): string {
  const t = s.replace(/\s+/g, ' ').trim()
  return t.length > n ? t.slice(0, n - 1) + '…' : t
}

export function cssPath(el: Element): string {
  const parts: string[] = []
  let cur: Element | null = el
  while (cur && cur.tagName !== 'BODY' && parts.length < 6) {
    let part = cur.tagName.toLowerCase()
    if (cur.id) {
      parts.unshift(`${part}#${cur.id}`)
      break
    }
    const parent: Element | null = cur.parentElement
    if (parent) {
      const tag = cur.tagName
      const same = Array.from(parent.children).filter((c) => c.tagName === tag)
      if (same.length > 1) part += `:nth-of-type(${same.indexOf(cur) + 1})`
    }
    parts.unshift(part)
    cur = parent
  }
  return parts.join(' > ')
}

export function describe(el: Element): Target {
  const section = el.closest('[id]')
  return {
    tag: el.tagName.toLowerCase(),
    text: clip((el as HTMLElement).innerText ?? el.textContent ?? '', MAX_TEXT),
    src: el.closest('[data-src]')?.getAttribute('data-src') ?? null,
    section: section?.id || null,
    path: cssPath(el),
    html: clip(el.outerHTML.replace(/ data-src="[^"]*"/g, ''), MAX_HTML),
  }
}

// A one-line label for the sheet: "h2 · Your team builds the software"
export function label(t: Target): string {
  return t.text ? `${t.tag} · ${clip(t.text, 60)}` : t.tag
}

// Elements worth a tap. Skips the page shell and the overlay itself, so a tap
// on the background selects nothing instead of "the whole page".
export function isSelectable(el: Element | null): el is Element {
  if (!el) return false
  if (el.closest('[data-improve-ui]')) return false
  return !['HTML', 'BODY'].includes(el.tagName) && el.id !== 'root'
}

// Things a person can mean when they tap with no text under the finger.
const MEDIA = 'img,svg,video,picture,canvas,iframe,input,button,textarea,select'

// A background glow or empty spacer: no text and nothing visual inside.
// Michael's first real tap landed on one of these, not on the section's copy.
export function isDecorative(el: Element): boolean {
  if ((el.textContent ?? '').trim()) return false
  return !(el.matches(MEDIA) || el.querySelector(MEDIA))
}

// From the elements under the finger, top first, take the first one that is
// real content. Null when the tap was on the overlay or on nothing.
// With a tap point, prefer elements whose own box is under the finger. Cards
// often stretch one button over the whole card with an ::after layer, so the
// button is "hit" everywhere though its text is only the title. Skipping it
// lets a tap on the card's body text select that text.
export function pickTarget(stack: Element[], point?: { x: number; y: number }): Element | null {
  if (stack[0]?.closest('[data-improve-ui]')) return null
  const ok = (el: Element) => isSelectable(el) && !isDecorative(el)
  if (point) {
    const own = stack.find((el) => ok(el) && boxHas(el, point))
    if (own) return own
  }
  return stack.find(ok) ?? null
}

function boxHas(el: Element, { x, y }: { x: number; y: number }): boolean {
  const r = el.getBoundingClientRect()
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
}

export function ancestors(el: Element | null): Element[] {
  const out: Element[] = []
  for (let cur = el; cur; cur = cur.parentElement) out.push(cur)
  return out
}

export function sameText(a: string, b: string): boolean {
  return a.replace(/\s+/g, ' ').trim() === b.replace(/\s+/g, ' ').trim()
}

export interface ImproveRequest {
  app: string
  page_url: string
  id_token: string
  items: ImproveItem[]
  client: { viewport: string; ua: string }
}

export function buildRequest(
  items: ImproveItem[],
  idToken: string,
  pageUrl: string,
  viewport: { w: number; h: number },
  ua: string,
  app: string = APP_ID,
): ImproveRequest {
  if (items.length === 0) throw new Error('Nothing to send yet')
  if (items.length > 30) throw new Error('Max 30 changes per send')
  return {
    app,
    page_url: pageUrl.split('#')[0],
    id_token: idToken,
    items,
    client: { viewport: `${viewport.w}x${viewport.h}`, ua: ua.slice(0, 200) },
  }
}
