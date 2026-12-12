import { site } from '@/content'
import { useBooking } from '@/hooks'

const INDEX = ['O.', 'H.', 'M.', 'R.']

/** The book's title and its index. It stays at the top of the page: nothing floats over the paper. */
export function Header() {
  const openBooking = useBooking()

  return (
    <header className="ln-header">
      <a href="#top" className="ln-header__title">{site.name} — Lab Book No. 1</a>
      <nav className="ln-nav" aria-label="Main">
        {site.nav.map((item, index) => (
          <a key={item.href} href={item.href}>
            <span aria-hidden="true" className="ln-nav__index">{INDEX[index]}</span> {item.label}
          </a>
        ))}
        <button type="button" aria-haspopup="dialog" onClick={() => openBooking('header')}>
          {site.headerCta} <span aria-hidden="true">→</span>
        </button>
      </nav>
    </header>
  )
}
