import { useState } from 'react'
import { career, contact, michael, partners, site } from '@/content'
import { useAnalytics, useSectionTracking } from '@/hooks'

function LogoRow({ logo, name, title, line }: { logo: string; name: string; title: string; line: string }) {
  return (
    <li className="ln-row items-center gap-x-8">
      <span className="flex h-11 w-[150px] shrink-0 items-center">
        <img src={logo} alt={`${name} logo`} loading="lazy" className="max-h-full max-w-full object-contain object-left" />
      </span>
      <div className="ln-row__text">
        <p>{title}</p>
        <p className="mt-0.5 font-mono text-[14px]">{line}</p>
      </div>
    </li>
  )
}

/** Who Michael is: where he worked and studied. */
export function About() {
  const { trackEvent, EVENTS } = useAnalytics()
  const sectionRef = useSectionTracking('about')

  return (
    <section ref={sectionRef} id="about" data-testid="about" className="ln-section ln-ruled gap-12">
      <p className="ln-label">{michael.eyebrow}</p>

      <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
        <img src={michael.photo} alt={contact.name} width={180} height={180} loading="lazy" className="h-[132px] w-[132px] shrink-0 border-[1.5px] border-ink object-cover sm:h-[180px] sm:w-[180px]" />
        <div className="ln-stack min-w-0 flex-[1_1_320px] gap-6">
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
            <LogoRow key={employer.name} logo={employer.logo} name={employer.name} title={employer.role} line={employer.line} />
          ))}
        </ul>
      </div>

      <div>
        <h3 className="ln-label ln-label--ink">{career.educationLabel}</h3>
        <ul aria-label={career.educationLabel} className="ln-rows">
          {career.education.map((school) => (
            <LogoRow key={school.school} logo={school.logo} name={school.school} title={school.school} line={[school.degree, school.detail].filter(Boolean).join(' · ')} />
          ))}
        </ul>
        <p className="mt-4 font-mono text-[14px]">{career.awardsLabel}: {career.awards.join(' · ')}</p>
      </div>
    </section>
  )
}

/** Who he brings in when a job needs more. Its own part, so the line over it keeps it apart from his CV. */
export function Partners() {
  const sectionRef = useSectionTracking('partners')

  return (
    <section ref={sectionRef} id="partners" data-testid="partners" className="ln-split ln-ruled">
      <div className="ln-stack">
        <p className="ln-h3">{partners.heading}</p>
        <p>{partners.body}</p>
      </div>
      <ul aria-label={partners.label} className="grid grid-cols-2 gap-px border-[1.5px] border-ink bg-ink">
        {partners.companies.map((company) => (
          <li key={company.name} className="bg-sheet">
            <a href={company.url} target="_blank" rel="noopener noreferrer" className="flex h-28 items-center justify-center px-5 hover:bg-paper md:px-8">
              <img src={company.logo} alt={company.name} loading="lazy" className="max-h-[56px] w-full max-w-[140px] object-contain" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The one loose sheet that closes the page: book a call. */
export function Contact() {
  const sectionRef = useSectionTracking('contact')
  const { trackEvent, EVENTS } = useAnalytics()
  const [more, setMore] = useState(false)

  const toggleMore = () => {
    setMore(!more)
    trackEvent(EVENTS.CTA_TOGGLE_DETAILS, { expanded: !more })
  }

  return (
    <section ref={sectionRef} id="contact" data-testid="contact-section" className="ln-ruled">
      <div className="ln-sheet">
        <h2 className="ln-h2">{contact.mainText}</h2>
        <p className="ln-measure">{site.closingBody}</p>
        <div className="ln-actions items-center">
          <a href={site.bookingPage} onClick={() => trackEvent(EVENTS.CTA_CLICK_BOOKING, { location: 'contact_cta' })} className="ln-btn ln-btn--call">
            {contact.bookingText} <span aria-hidden="true">→</span>
          </a>
          <button type="button" aria-expanded={more} aria-label={more ? 'Show less' : 'Show more details'} onClick={toggleMore} className="ln-mono ln-link min-h-[44px] px-1">
            {more ? <>Less <span aria-hidden="true">↑</span></> : <>More <span aria-hidden="true">↓</span></>}
          </button>
        </div>
        {more && <p className="ln-note ln-measure">{contact.expandedText}</p>}
      </div>
    </section>
  )
}
