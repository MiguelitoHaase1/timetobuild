// Network edges of the #improve overlay: Google sign-in and the queue insert.
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL, type ImproveRequest } from './core'

interface GoogleId {
  initialize(o: { client_id: string; callback: (r: { credential: string }) => void; auto_select?: boolean; use_fedcm_for_prompt?: boolean }): void
  renderButton(el: HTMLElement, o: Record<string, unknown>): void
  disableAutoSelect(): void
}
declare global {
  interface Window {
    google?: { accounts: { id: GoogleId } }
  }
}

let gsiPromise: Promise<GoogleId> | null = null

export function loadGoogle(): Promise<GoogleId> {
  if (window.google?.accounts?.id) return Promise.resolve(window.google.accounts.id)
  gsiPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.onload = () => (window.google ? resolve(window.google.accounts.id) : reject(new Error('Google sign-in did not load')))
    s.onerror = () => {
      gsiPromise = null
      reject(new Error('Could not reach Google sign-in'))
    }
    document.head.appendChild(s)
  })
  return gsiPromise
}

export async function sendRequest(req: ImproveRequest, fetchImpl: typeof fetch = fetch): Promise<void> {
  const r = await fetchImpl(`${SUPABASE_URL}/rest/v1/improve_requests`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(req),
  })
  if (!r.ok) throw new Error(`Send failed (${r.status}): ${(await r.text()).slice(0, 200)}`)
}
