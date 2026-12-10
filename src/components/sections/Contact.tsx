import { ReactNode } from 'react'
import { ContactCTA } from '../ui/ContactCTA'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { CareerPath } from '../ui/CareerPath'
import { CountUp } from '../ui/CountUp'
import { career, contact, michael, site } from '@/content'
import { useSectionTracking } from '@/hooks'

function SmallLabel({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">{children}</p>
}

/** A small award rosette, drawn in the site's stroke weight. */
function Laurel() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 flex-shrink-0 text-coral"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
    </svg>
  )
}

/** The big numbers from the path above. Each counts up once as it scrolls into view. */
function ProofNumbers() {
  return (
    <div className="mt-12 lg:mt-14">
      <SmallLabel>{career.proofLabel}</SmallLabel>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
        {career.proof.map((proof) => (
          <li key={proof.label} className="border-l-2 border-coral/60 pl-4">
            <p className="font-serif text-[34px] font-semibold leading-none text-white md:text-[40px]">
              <CountUp value={proof.value} prefix={proof.prefix} suffix={proof.suffix} />
            </p>
            <p className="mt-2 text-[13px] leading-snug text-white/60">{proof.label}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Contact() {
  const sectionRef = useSectionTracking('contact')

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
            </figcaption>
          </div>

          <div className="mt-12 lg:mt-14">
            <h3 className="font-serif text-2xl font-semibold text-white md:text-[28px]">{career.heading}</h3>
            <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-white/70">{career.intro}</p>
            <div className="mt-8 lg:mt-4">
              <CareerPath />
            </div>
          </div>

          <ProofNumbers />

          <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            <div>
              <SmallLabel>{career.educationLabel}</SmallLabel>
              <ul className="space-y-4">
                {career.education.map((school) => (
                  <li key={school.school} className="flex items-center gap-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
                      <img src={school.logo} alt={`${school.school} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
                    </span>
                    <p className="text-[14px] leading-snug text-white/60">
                      <span className="block text-[15px] font-semibold text-white">{school.school}</span>
                      {school.degree} <span className="text-white/40">· {school.detail}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SmallLabel>{career.awardsLabel}</SmallLabel>
              <ul className="flex flex-wrap gap-2">
                {career.awards.map((award) => (
                  <li
                    key={award}
                    className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-1.5 pl-2.5 pr-3.5 text-[13px] font-medium text-white/80"
                  >
                    <Laurel />
                    {award}
                  </li>
                ))}
              </ul>
            </div>
          </div>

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
