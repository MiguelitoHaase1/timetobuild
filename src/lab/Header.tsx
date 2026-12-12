import { site } from '@/content'
import { useBooking } from '@/hooks'
import logo from '../../design/logo/Time-To-Build.svg'

/** The logo, the menu and the way to get in touch. It follows the reader down the page, as on the live site (Michael, 12 Dec 2026). */
export function Header() {
  const openBooking = useBooking()

  return (
    <header className="ln-header">
      <a href="#top" className="ln-logo"><img src={logo} alt={site.name} width={770} height={98} /></a>
      <nav className="ln-nav" aria-label="Main">
        {site.nav.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
        <button type="button" aria-haspopup="dialog" onClick={() => openBooking('header')} className="ln-btn ln-btn--call">
          {site.headerCta}
        </button>
      </nav>
    </header>
  )
}
