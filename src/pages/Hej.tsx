import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Booker } from '@/components/ui/Booker'
import { OutcomeConveyor } from '@/components/ui/OutcomeConveyor'
import { contact, hej, hero, michael, site } from '@/content'
import { useAnalytics, useSectionTracking } from '@/hooks'
import { Footer } from '@/lab/Footer'
import { BookingHeader } from '@/lab/Header'
import { Slides } from '@/lab/Slides'
import { CALL_LENGTHS, type CallLength } from '@/lib/booking'

/** /hej is 15 minutes, /hej/30mins is 30, as on the Lovable page: a link can ask for a longer call. */
const pathFor = (minutes: CallLength) => (minutes === 15 ? site.bookingPage : `${site.bookingPage}/${minutes}mins`)

/** Who Michael is, his open times, and the short version of what he does. Every "get in touch" button leads here. */
export function Hej() {
  const { length } = useParams()
  const minutes = CALL_LENGTHS.find((option) => length === `${option}mins`) ?? 15
  const navigate = useNavigate()
  const { trackEvent, EVENTS } = useAnalytics()
  const [filling, setFilling] = useState(false)
  const bookRef = useSectionTracking('hej_booking')
  const storyRef = useSectionTracking('hej_story')
  const cardRef = useRef<HTMLDivElement>(null)

  // While a guest writes their details, the rest of the page steps back. `inert` has no React 18 prop.
  useEffect(() => {
    if (storyRef.current) storyRef.current.inert = filling
  }, [filling, storyRef])

  /** The last slide says "Book 15 minutes", so that is what it gives. */
  const toFifteenMinutes = () => {
    navigate(pathFor(15), { replace: true })
    cardRef.current?.focus({ preventScroll: true })
    bookRef.current?.scrollIntoView()
  }

  const lead = hero.heading.slice(0, hero.heading.length - hero.headingAccent.length)

  return (
    <div id="top" className="ln-page">
      <div className="ln-margin ln-margin--close">
        <BookingHeader cta={hej.headerCta} />
        <main className="contents">
          <section ref={bookRef} id="book" className="ln-section gap-8">
            <div className="flex items-start gap-4 sm:gap-8">
              <img src={michael.photo} alt={contact.name} width={132} height={132} className="h-20 w-20 shrink-0 border-[1.5px] border-ink object-cover sm:h-[132px] sm:w-[132px]" />
              <div className="min-w-0">
                <p className="ln-label">{contact.name}</p>
                <h1 className="ln-h2 mt-1.5 max-sm:text-[30px]">{hej.heading}</h1>
                <p className="ln-mono mt-2">{minutes} minutes · {hej.when}</p>
              </div>
            </div>
            <ul aria-label="Other ways to reach me" className="ln-mono -my-3 flex flex-wrap gap-x-7">
              <li><a href={`mailto:${contact.email}`} onClick={() => trackEvent(EVENTS.CTA_CLICK_EMAIL, { location: 'hej' })} className="ln-link inline-block py-3">{contact.email}</a></li>
              <li><a href={contact.phone.href} className="ln-link inline-block py-3">{contact.phone.label}</a></li>
              <li>
                <a href={michael.linkedin.url} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent(EVENTS.TEAM_CLICK_LINKEDIN, { team_member: contact.name, linkedin_url: michael.linkedin.url })} className="ln-link inline-block py-3">
                  {hej.linkedin} <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
            <div ref={cardRef} tabIndex={-1} role="region" aria-label="Book a call" className="ln-sheet items-stretch focus:outline-none">
              <Booker minutes={minutes} onMinutes={(next) => navigate(pathFor(next), { replace: true })} onFilling={setFilling} />
            </div>
          </section>

          <section ref={storyRef} id="story" className={`ln-section gap-10 transition-opacity duration-500 motion-reduce:transition-none ${filling ? 'opacity-30' : ''}`}>
            <div className="ln-stack">
              <p className="ln-label">{hej.story.label}</p>
              <h2 className="ln-h2 [text-wrap:balance]">{lead}<span className="ln-marker">{hero.headingAccent}</span></h2>
            </div>
            <figure className="ln-figure">
              <div className="ln-figure__frame aspect-auto p-4 sm:p-10"><OutcomeConveyor label={hero.illustrationLabel} /></div>
              <figcaption>{hej.story.caption}</figcaption>
            </figure>
            {/* On a phone the link comes after the slides. On a wide screen it stands under the words. */}
            <div className="grid gap-x-14 gap-y-8 min-[900px]:grid-cols-2 min-[900px]:grid-rows-[auto_1fr]">
              <div className="ln-stack gap-6">
                <p className="ln-h3">{hej.story.lead}</p>
                <p>{hej.story.body}</p>
              </div>
              <div className="min-w-0 min-[900px]:row-span-2"><Slides label={hej.slidesLabel} slides={hej.slides} last={{ label: 'Book 15 minutes', onClick: toFifteenMinutes }} /></div>
              <div><a href="/" className="ln-btn ln-btn--ghost">{hej.story.more} <span aria-hidden="true">→</span></a></div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}
