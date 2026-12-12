import { ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ContactCTA } from '../ui/ContactCTA'
import { Reveal } from '../ui/Reveal'
import { career, contact, michael, partners, site } from '@/content'
import { useAnalytics, useSectionTracking } from '@/hooks'

function SmallLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-6 text-center text-[15px] font-semibold text-text-secondary">{children}</p>
  )
}

const wall: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
const plaque: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}
/** Reduced motion: the same tree, with nothing to animate. */
const still: Variants = { hidden: {}, show: {} }

/** Michael is one person. This says who he brings in when a job needs more, and that he stays responsible. */
function Partners() {
  return (
    <div data-testid="partners" className="mt-12 grid items-center gap-8 rounded-panel bg-white px-6 py-8 ring-1 ring-black/5 md:p-10 lg:mt-16 lg:grid-cols-2 lg:gap-12">
      <div className="text-center lg:text-left">
        <p className="font-heading text-[24px] font-semibold leading-tight text-text-primary md:text-[30px]">{partners.heading}</p>
        <p className="mt-3 text-[17px] leading-relaxed text-text-secondary [text-wrap:pretty] md:text-lg">{partners.body}</p>
      </div>
      <ul aria-label={partners.label} className="grid grid-cols-2 gap-3">
        {partners.companies.map((company) => (
          <li key={company.name}>
            <a
              href={company.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-24 items-center justify-center rounded-xl bg-cream-panel px-5 transition-colors duration-hover hover:bg-[#EAE8E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral md:h-28 md:px-8"
            >
              <img src={company.logo} alt={company.name} loading="lazy" className="max-h-[60px] w-full max-w-[150px] object-contain" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** The wall of fame: one plaque per employer, most recent first, with only the most senior role there. */
function Employers() {
  const reduceMotion = useReducedMotion() ?? false

  return (
    <div className="mt-12 lg:mt-16">
      <SmallLabel>{career.employersLabel}</SmallLabel>
      <motion.ul
        aria-label={career.employersLabel}
        variants={reduceMotion ? still : wall}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-x-8 gap-y-6 md:grid-cols-2 lg:flex lg:flex-wrap lg:justify-center lg:gap-x-6 lg:gap-y-12"
      >
        {career.employers.map((employer) => (
          <motion.li
            key={employer.name}
            variants={reduceMotion ? still : plaque}
            className="grid grid-cols-[104px_1fr] items-center gap-x-4 lg:block lg:w-[calc(25%-18px)] lg:text-center"
          >
            <span
              className="flex h-[68px] items-center justify-center rounded-xl ring-1 ring-black/5 px-4 py-3.5 lg:h-28 lg:rounded-2xl lg:px-9 lg:py-7"
              style={{ backgroundColor: employer.tile ?? '#FFFFFF' }}
            >
              <img
                src={employer.logo}
                alt={`${employer.name} logo`}
                className="max-h-full max-w-full object-contain"
                style={employer.logoScale ? { transform: `scale(${employer.logoScale})` } : undefined}
                loading="lazy"
              />
            </span>
            <div className="min-w-0 lg:mt-4 lg:px-1">
              <p className="text-[15px] font-semibold leading-snug text-text-primary">{employer.role}</p>
              <p className="mt-1 text-[13px] leading-snug text-text-secondary">{employer.line}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}

function Education() {
  return (
    <div className="mt-12 border-t border-border-light pt-10 lg:mt-16 lg:pt-12">
      <SmallLabel>{career.educationLabel}</SmallLabel>
      <ul aria-label={career.educationLabel} className="grid gap-5 md:grid-cols-3 md:gap-6">
        {career.education.map((school) => (
          <li key={school.school} className="flex items-center gap-4">
            <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-white p-2 ring-1 ring-black/5">
              <img src={school.logo} alt={`${school.school} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
            </span>
            <p className="text-[13px] leading-snug text-text-secondary">
              <span className="block text-[15px] font-semibold text-text-primary">{school.school}</span>
              {school.degree}
              {school.detail && <span className="text-text-muted"> · {school.detail}</span>}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-balance text-center text-[13px] leading-relaxed text-text-muted">
        {career.awardsLabel}: {career.awards.join(' · ')}
      </p>
    </div>
  )
}

export function Contact() {
  const sectionRef = useSectionTracking('contact')
  const { trackEvent, EVENTS } = useAnalytics()

  return (
    <section ref={sectionRef} id="contact" data-testid="contact-section" className="sheet scroll-mt-16 bg-charcoal px-6 pt-24 md:pt-32">
      {/* Why me sits straight on the page, on cream, with no card around it. */}
      <div id="about" className="-mx-6 -mt-24 mb-20 scroll-mt-16 bg-cream-panel px-6 pb-20 pt-24 md:-mt-32 md:pt-32">
      <Reveal className="mx-auto max-w-6xl">
        <figure aria-label={michael.eyebrow}>
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:gap-8 md:text-left">
            <img
              src={michael.photo}
              alt={contact.name}
              className="h-28 w-28 flex-shrink-0 rounded-full object-cover ring-4 ring-coral/40"
            />
            <figcaption className="max-w-2xl">
              <p className="font-display text-xl leading-snug text-text-primary md:text-2xl">{michael.lead}</p>
              <a
                href={michael.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent(EVENTS.TEAM_CLICK_LINKEDIN, { team_member: contact.name, linkedin_url: michael.linkedin.url })
                }
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-border-medium bg-white py-1.5 pl-1.5 pr-4 text-[14px] font-medium text-text-primary transition-colors hover:border-coral"
              >
                <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0A66C2]">
                  <svg className="h-3.5 w-3.5" fill="#FFFFFF" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                  </svg>
                </span>
                {michael.linkedin.label}
                <span aria-hidden="true" className="text-text-muted">↗</span>
              </a>
            </figcaption>
          </div>

          <Employers />
          <Education />
        </figure>
        {/* After the whole CV, outside it: first who Michael is, then who he works with. */}
        <Partners />
      </Reveal>
      </div>

      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-white/70">{site.closingBody}</p>
        <ContactCTA />
      </Reveal>

      <footer className="mx-auto mt-24 max-w-6xl border-t border-white/10 py-8 text-[13px] leading-relaxed text-white/50">
        <p>
          © {new Date().getFullYear()} {site.name} · {contact.name}
        </p>
      </footer>
    </section>
  )
}
