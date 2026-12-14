import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Booker } from '@/components/ui/Booker'
import { OutcomeConveyor } from '@/components/ui/OutcomeConveyor'
import { contact, hej, hero, michael, site } from '@/content'
import { useAnalytics, useSectionTracking } from '@/hooks'
import { Footer } from '@/lab/Footer'
import { LogoHeader } from '@/lab/Header'
import { CALL_LENGTHS, type CallLength } from '@/lib/booking'

/** /hej is 15 minutes, /hej/30mins is 30, as on the Lovable page: a link can ask for a longer call. */
const pathFor = (minutes: CallLength) => (minutes === 15 ? site.bookingPage : `${site.bookingPage}/${minutes}mins`)

/** Who Michael is, his open times, and a link to the front page. Every "get in touch" button leads here. */
export function Hej() {
  const { length } = useParams()
  const minutes = CALL_LENGTHS.find((option) => length === `${option}mins`) ?? 15
  const navigate = useNavigate()
  const { trackEvent, EVENTS } = useAnalytics()
  const [filling, setFilling] = useState(false)
  const bookRef = useSectionTracking('hej_booking')
  const storyRef = useSectionTracking('hej_story')

  // While a guest writes their details, the rest of the page steps back. `inert` has no React 18 prop.
  useEffect(() => {
    if (storyRef.current) storyRef.current.inert = filling
  }, [filling, storyRef])

  return (
    <div id="top" className="ln-page">
      <div className="ln-margin ln-margin--close">
        <LogoHeader />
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
            <div role="region" aria-label="Book a call" className="ln-sheet items-stretch">
              <Booker minutes={minutes} onMinutes={(next) => navigate(pathFor(next), { replace: true })} onFilling={setFilling} />
            </div>
          </section>

          {/* One thing after the booking: the little drawing with the way to the rest in its frame, like a closed video. The link covers
              the whole frame. Michael dropped the slides and the story here, 13 Dec 2026, and joined the two the day after. */}
          <section ref={storyRef} id="story" aria-label={hej.more} className={`transition-opacity duration-500 motion-reduce:transition-none ${filling ? 'opacity-30' : ''}`}>
            <figure className="ln-figure max-w-[620px]">
              <div className="ln-figure__frame ln-cover aspect-auto">
                <div className="ln-cover__art p-4 sm:p-8"><OutcomeConveyor label={hero.illustrationLabel} /></div>
                <a href="/" className="ln-cover__bar">
                  <span className="ln-cover__play flex-1 justify-between">{hej.more} <span aria-hidden="true">→</span></span>
                </a>
              </div>
            </figure>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}
