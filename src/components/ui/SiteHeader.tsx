import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { contact, site } from '@/content'
import { useAnalytics } from '@/hooks'

/** Fixed top bar. Bare at the very top of the page, frosted cream once the reader scrolls. */
export function SiteHeader() {
  const [solid, setSolid] = useState(false)
  const { trackEvent, EVENTS } = useAnalytics()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8)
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
          className="flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight text-text-primary"
        >
          {/* Michael's maker's mark: MH in a rust ring, with the one sage dot on the page. */}
          <svg aria-hidden="true" data-testid="maker-mark" viewBox="0 0 46 46" className="h-8 w-8">
            <circle cx="23" cy="23" r="21" fill="none" stroke="#C4532F" strokeWidth="2" />
            <text x="23" y="29.5" textAnchor="middle" fontFamily="Newsreader, Georgia, serif" fontWeight="600" fontSize="19" fill="#14171C">MH</text>
            <circle cx="41" cy="10" r="2.6" fill="#7E9A76" />
          </svg>
          {site.name}
        </a>

        <nav aria-label="Main" className="flex items-center gap-7">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden text-sm font-medium text-text-secondary transition-colors hover:text-coral md:block"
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
      {/* How far down the page the reader is */}
      <motion.div
        aria-hidden="true"
        data-testid="scroll-progress"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-coral"
      />
    </header>
  )
}
