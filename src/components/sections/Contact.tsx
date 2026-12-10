import { ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ContactCTA } from '../ui/ContactCTA'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { career, contact, michael, site } from '@/content'
import { useAnalytics, useSectionTracking } from '@/hooks'

function SmallLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-6 text-center text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">{children}</p>
  )
}

const wall: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
const plaque: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}
/** Reduced motion: the same tree, with nothing to animate. */
const still: Variants = { hidden: {}, show: {} }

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
              className="flex h-[68px] items-center justify-center rounded-xl px-4 py-3.5 lg:h-28 lg:rounded-2xl lg:px-9 lg:py-7"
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
              <p className="text-[15px] font-semibold leading-snug text-white">{employer.role}</p>
              <p className="mt-1 text-[13px] leading-snug text-white/60">{employer.line}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}

function Education() {
  return (
    <div className="mt-12 border-t border-white/10 pt-10 lg:mt-16 lg:pt-12">
      <SmallLabel>{career.educationLabel}</SmallLabel>
      <ul aria-label={career.educationLabel} className="grid gap-5 md:grid-cols-3 md:gap-6">
        {career.education.map((school) => (
          <li key={school.school} className="flex items-center gap-4">
            <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-white p-2">
              <img src={school.logo} alt={`${school.school} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
            </span>
            <p className="text-[13px] leading-snug text-white/60">
              <span className="block text-[15px] font-semibold text-white">{school.school}</span>
              {school.degree}
              {school.detail && <span className="text-white/40"> · {school.detail}</span>}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-balance text-center text-[13px] leading-relaxed text-white/40">
        {career.awardsLabel}: {career.awards.join(' · ')}
      </p>
    </div>
  )
}

/** The tools in daily use. Every mark sits on a white tile, because several are black. */
function Stack() {
  return (
    <div className="mt-12 border-t border-white/10 pt-10 lg:mt-16 lg:pt-12">
      <SmallLabel>{career.stackLabel}</SmallLabel>
      <ul aria-label={career.stackLabel} className="grid grid-cols-4 gap-x-2 gap-y-6 sm:grid-cols-6 lg:grid-cols-12">
        {career.stack.map((tool) => (
          <li key={tool.name} className="flex flex-col items-center gap-2.5 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-3.5">
              <img src={tool.logo} alt={`${tool.name} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
            </span>
            <span className="text-[12px] font-medium leading-tight text-white/70">{tool.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Contact() {
  const sectionRef = useSectionTracking('contact')
  const { trackEvent, EVENTS } = useAnalytics()

  return (
    <section ref={sectionRef} id="contact" data-testid="contact-section" className="sheet scroll-mt-16 bg-text-primary px-6 pt-24 md:pt-32">
      <Reveal className="mx-auto mb-20 max-w-6xl">
        <figure
          aria-label={michael.eyebrow}
          className="rounded-panel border border-white/10 bg-white/5 px-6 py-8 md:px-10 md:py-11 lg:px-14 lg:py-14"
        >
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:gap-8 md:text-left">
            <img
              src={michael.photo}
              alt={contact.name}
              className="h-28 w-28 flex-shrink-0 rounded-full object-cover ring-4 ring-coral/40"
            />
            <figcaption className="max-w-2xl">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-coral">{michael.eyebrow}</p>
              <p className="font-serif text-xl leading-snug text-white md:text-2xl">{michael.lead}</p>
              {/* One person and his agents: said right under the opening line, where it is hard to miss. */}
              <p data-testid="why-me-solo" className="mt-3 font-serif text-xl leading-snug text-coral md:text-2xl">
                {michael.solo}
              </p>
              <a
                href={michael.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent(EVENTS.TEAM_CLICK_LINKEDIN, { team_member: contact.name, linkedin_url: michael.linkedin.url })
                }
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-[14px] font-medium text-white transition-colors hover:border-coral hover:bg-white/10"
              >
                <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0A66C2]">
                  <svg className="h-3.5 w-3.5" fill="#FFFFFF" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                  </svg>
                </span>
                {michael.linkedin.label}
                <span aria-hidden="true" className="text-white/50">↗</span>
              </a>
            </figcaption>
          </div>

          <Employers />
          <Education />
          <Stack />

          <p className="mt-12 border-t border-white/10 pt-8 text-balance text-center font-serif text-xl text-white md:text-2xl lg:mt-14">
            {michael.thesis}
          </p>
        </figure>
      </Reveal>

      <Reveal className="mx-auto max-w-4xl text-center">
        <SectionHeading level={2} centered className="section-heading mb-5 text-white">
          {site.closingHeading}
        </SectionHeading>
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
