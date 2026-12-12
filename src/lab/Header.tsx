import { site } from '@/content'
import { useBooking } from '@/hooks'
import logo from '../../design/logo/Time-To-Build.svg'

/** The logo and the menu. It stays at the top of the page: nothing floats over the paper. */
export function Header() {
  const openBooking = useBooking()

  return (
    <header className="ln-header">
      <a href="#top" className="ln-logo"><img src={logo} alt={site.name} width={770} height={98} /></a>
      <nav className="ln-nav" aria-label="Main">
        {site.nav.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
        <button type="button" aria-haspopup="dialog" onClick={() => openBooking('header')}>
          {site.headerCta} <span aria-hidden="true">→</span>
        </button>
      </nav>
    </header>
  )
}
