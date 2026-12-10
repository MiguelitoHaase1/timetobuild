// The drop-in overlay bundle (dist/improve/overlay-app.js). Any app loads the
// tiny loader public/improve/overlay.js, which pulls this in only when the URL
// carries #improve. It renders in a Shadow DOM, so the host page's CSS can't
// touch it and its CSS can't leak out.
import { createRoot, type Root } from 'react-dom/client'
import ImproveApp from './ImproveApp'
import css from './overlay.css?inline'

interface ImproveGlobal {
  hub: string
  app: string
  start?: () => void
}

declare global {
  interface Window {
    __improve?: ImproveGlobal
  }
}

const HOST_ID = 'improve-overlay-host'
let root: Root | null = null

function stop() {
  root?.unmount()
  root = null
  document.getElementById(HOST_ID)?.remove()
  if (/^#improve$/i.test(location.hash)) history.replaceState(null, '', location.pathname + location.search)
}

function start() {
  const cfg = window.__improve
  if (!cfg || document.getElementById(HOST_ID)) return
  const host = document.createElement('div')
  host.id = HOST_ID
  host.setAttribute('data-improve-ui', '')
  const shadow = host.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  style.textContent = css
  const mount = document.createElement('div')
  shadow.append(style, mount)
  document.body.appendChild(host)
  root = createRoot(mount)
  root.render(<ImproveApp onExit={stop} app={cfg.app} hub={cfg.hub} />)
}

if (window.__improve) {
  window.__improve.start = start
  start()
}
