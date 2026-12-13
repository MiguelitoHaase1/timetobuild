import { site } from '@/content'
import { useAnalytics } from '@/hooks'
import logo from '../../design/logo/Time-To-Build.svg'

/** The logo, the menu and the way to get in touch. It follows the reader down the page, as on the live site (Michael, 12 Dec 2026). */
export function Header() {
  const { trackEvent, EVENTS } = useAnalytics()

  return (
    <header className="ln-header">
      <a href="#top" className="ln-logo"><img src={logo} alt={site.name} width={770} height={98} /></a>
      <nav className="ln-nav" aria-label="Main">
        {site.nav.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
        <a href={site.bookingPage} onClick={() => trackEvent(EVENTS.CTA_CLICK_BOOKING, { location: 'header' })} className="ln-btn ln-btn--call">
          {site.headerCta}
        </a>
      </nav>
    </header>
  )
}

/** The header on /hej and /listen is only the logo, which leads back to the site. Those pages do one thing, so they need no button to another. */
export function LogoHeader() {
  return (
    <header className="ln-header">
      <a href="/" className="ln-logo"><img src={logo} alt={site.name} width={770} height={98} /></a>
    </header>
  )
}
