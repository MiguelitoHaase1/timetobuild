// Mounts the improve overlay only while the URL asks for it: /improve, or any
// page with #improve. A plain page view never shows it, even in a tab that
// used improve mode before. Ordinary visitors never download the overlay: it's
// a separate lazy chunk.
import { lazy, Suspense, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { isImproveHash, isImprovePath } from './core'

const ImproveApp = lazy(() => import('./ImproveApp'))

export function ImproveEasterEgg() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  // In memory only: #improve keeps it on through in-page anchors (#contact),
  // and the next full page load starts clean.
  const [hashUnlocked, setHashUnlocked] = useState(() => isImproveHash(location.hash))

  useEffect(() => {
    // Older builds remembered improve mode per tab. Forget it.
    sessionStorage.removeItem('improve.active')
    const onHash = () => isImproveHash(location.hash) && setHashUnlocked(true)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (!isImprovePath(pathname) && !hashUnlocked) return null

  const exit = () => {
    setHashUnlocked(false)
    if (isImprovePath(pathname)) navigate('/', { replace: true })
    else if (isImproveHash(location.hash)) history.replaceState(null, '', location.pathname + location.search)
  }

  return (
    <Suspense fallback={null}>
      <ImproveApp onExit={exit} />
    </Suspense>
  )
}
