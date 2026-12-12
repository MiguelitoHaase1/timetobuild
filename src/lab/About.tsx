import { useState } from 'react'
import { career, contact, michael, partners, site } from '@/content'
import { useAnalytics, useBooking, useSectionTracking } from '@/hooks'

const logoClass = 'ln-print max-h-full max-w-full object-contain object-left'

/** Who Michael is: where he worked and studied. Then, last, who he brings in when a job needs more. */
export function About() {
  const { trackEvent, EVENTS } = useAnalytics()
  const sectionRef = useSectionTracking('about')

  return (
    <section ref={sectionRef} id="about" data-testid="about" className="ln-section scroll-mt-8 !gap-12">
      <div className="ln-entry-line">{michael.eyebrow}</div>

      <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
        <img src={michael.photo} alt={contact.name} width={180} height={180} className="ln-photo h-[132px] w-[132px] shrink-0 border-[1.5px] border-ink object-cover sm:h-[180px] sm:w-[180px]" />
        <div className="ln-stack min-w-0 flex-[1_1_320px] !gap-6">
          <p className="ln-h3 max-w-[640px]">{michael.lead}</p>
          <a
            href={michael.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent(EVENTS.TEAM_CLICK_LINKEDIN, { team_member: contact.name, linkedin_url: michael.linkedin.url })}
            className="ln-btn ln-btn--ghost self-start"
          >
            {michael.linkedin.label} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div>
        <h3 className="ln-label ln-label--ink">{career.employersLabel}</h3>
        <ul aria-label={career.employersLabel} className="ln-rows">
          {career.employers.map((employer) => (
            <li key={employer.name} className="ln-row items-center !gap-x-8">
              <span className="flex h-11 w-[150px] shrink-0 items-center">
                {/* Jabra's mark is black on its own yellow: without the tile it is simply black. */}
                <img src={employer.logo} alt={`${employer.name} logo`} loading="lazy" className={logoClass} />
              </span>
              <div className="ln-row__text">
                <p>{employer.role}</p>
                <p className="mt-0.5 font-mono text-[14px]">{employer.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="ln-label ln-label--ink">{career.educationLabel}</h3>
        <ul aria-label={career.educationLabel} className="ln-rows">
          {career.education.map((school) => (
            <li key={school.school} className="ln-row items-center !gap-x-8">
              <span className="flex h-11 w-[150px] shrink-0 items-center">
                <img src={school.logo} alt={`${school.school} logo`} loading="lazy" className={logoClass} />
              </span>
              <div className="ln-row__text">
                <p>{school.school}</p>
                <p className="mt-0.5 font-mono text-[14px]">{school.degree}{school.detail && ` · ${school.detail}`}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-[14px]">{career.awardsLabel}: {career.awards.join(' · ')}</p>
      </div>

      <div data-testid="partners" className="ln-split border-t-[1.5px] border-ink pt-8">
        <div className="ln-stack">
          <p className="ln-h3">{partners.heading}</p>
          <p>{partners.body}</p>
        </div>
        <ul aria-label={partners.label} className="grid grid-cols-2 gap-px border-[1.5px] border-ink bg-ink">
          {partners.companies.map((company) => (
            <li key={company.name} className="bg-sheet">
              <a href={company.url} target="_blank" rel="noopener noreferrer" className="flex h-28 items-center justify-center px-5 hover:bg-paper md:px-8">
                <img src={company.logo} alt={company.name} loading="lazy" className="ln-print max-h-[56px] w-full max-w-[140px] object-contain" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** The one loose sheet that closes the entry: book a call. */
export function NextEntry() {
  const sectionRef = useSectionTracking('contact')
  const { trackEvent, EVENTS } = useAnalytics()
  const openBooking = useBooking()
  const [more, setMore] = useState(false)

  const toggleMore = () => {
    setMore(!more)
    trackEvent(EVENTS.CTA_TOGGLE_DETAILS, { expanded: !more })
  }

  return (
    <section ref={sectionRef} id="contact" data-testid="contact-section" className="ln-sheet scroll-mt-8">
      <div className="ln-label">Next entry</div>
      <h2 className="ln-h2">{contact.mainText}</h2>
      <p className="ln-measure">{site.closingBody}</p>
      <div className="ln-actions items-center">
        <button type="button" aria-haspopup="dialog" onClick={() => openBooking('contact_cta')} className="ln-btn">
          {contact.bookingText} <span aria-hidden="true">→</span>
        </button>
        <button type="button" aria-expanded={more} aria-label={more ? 'Show less' : 'Show more details'} onClick={toggleMore} className="ln-mono ln-link min-h-[44px] px-1">
          {more ? <>Less <span aria-hidden="true">↑</span></> : <>More <span aria-hidden="true">↓</span></>}
        </button>
      </div>
      {more && <p className="ln-note ln-measure">{contact.expandedText}</p>}
      <div className="ln-signatures">
        <div>Recorded by {contact.name}</div>
        <div>Witnessed by [you]</div>
      </div>
    </section>
  )
}
