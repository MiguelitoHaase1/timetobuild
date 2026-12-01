import { useEffect, useState } from 'react'
import { contact, site } from '@/content'
import { useAnalytics } from '@/hooks'

/** Fixed top bar. See-through over the opening video, cream once the reader scrolls past it. */
export function SiteHeader() {
  const [solid, setSolid] = useState(false)
  const { trackEvent, EVENTS } = useAnalytics()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
        solid ? 'border-b border-border-light bg-cream/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a
          href="#top"
          className={`flex items-center gap-2.5 font-serif text-lg font-semibold tracking-tight transition-colors ${
            solid ? 'text-text-primary' : 'text-white'
          }`}
        >
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-coral" />
          {site.name}
        </a>

        <nav aria-label="Main" className="flex items-center gap-7">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`hidden text-sm font-medium transition-colors hover:text-coral md:block ${
                solid ? 'text-text-secondary' : 'text-white/85'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={contact.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent(EVENTS.CTA_CLICK_BOOKING, { location: 'header' })}
            className="rounded-button bg-coral px-4 py-2 text-sm font-medium text-white transition-all duration-hover hover:-translate-y-0.5 hover:shadow-lg"
          >
            {site.headerCta}
          </a>
        </nav>
      </div>
    </header>
  )
}
