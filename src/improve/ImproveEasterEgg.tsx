// Mounts the improve overlay when someone opens /improve (or any page with
// #improve). Ordinary visitors never download it: it's a separate lazy chunk.
import { lazy, Suspense, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { isImproveHash, isImprovePath } from './core'

const ImproveApp = lazy(() => import('./ImproveApp'))
const ACTIVE_KEY = 'improve.active'

export function ImproveEasterEgg() {
  // Once unlocked it stays on for the tab, so in-page anchors (#contact)
  // don't switch it off.
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const [active, setActive] = useState(
    () => isImprovePath(pathname) || isImproveHash(location.hash) || sessionStorage.getItem(ACTIVE_KEY) === '1',
  )

  // /improve is only the door: show the home page underneath.
  useEffect(() => {
    if (!isImprovePath(pathname)) return
    setActive(true)
    navigate(`/${search}`, { replace: true })
  }, [pathname, search, navigate])

  useEffect(() => {
    const onHash = () => isImproveHash(location.hash) && setActive(true)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (active) sessionStorage.setItem(ACTIVE_KEY, '1')
  }, [active])

  if (!active) return null

  const exit = () => {
    sessionStorage.removeItem(ACTIVE_KEY)
    if (isImproveHash(location.hash)) history.replaceState(null, '', location.pathname + location.search)
    setActive(false)
  }

  return (
    <Suspense fallback={null}>
      <ImproveApp onExit={exit} />
    </Suspense>
  )
}
