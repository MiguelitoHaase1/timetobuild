import { ContactCTA } from '../ui/ContactCTA'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { contact, michael, site } from '@/content'
import { useSectionTracking } from '@/hooks'

export function Contact() {
  const sectionRef = useSectionTracking('contact')

  return (
    <section ref={sectionRef} id="contact" className="scroll-mt-16 rounded-t-[28px] bg-text-primary px-6 pt-24 md:rounded-t-[48px] md:pt-32">
      <Reveal className="mx-auto mb-20 max-w-3xl">
        <figure
          aria-label={michael.eyebrow}
          className="flex flex-col items-center gap-6 rounded-panel border border-white/10 bg-white/5 p-7 text-center md:flex-row md:items-start md:gap-8 md:p-9 md:text-left"
        >
          <img
            src={michael.photo}
            alt={contact.name}
            className="h-28 w-28 flex-shrink-0 rounded-full object-cover ring-4 ring-coral/40"
          />
          <figcaption>
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-coral">{michael.eyebrow}</p>
            <p className="font-serif text-xl leading-snug text-white md:text-2xl">{michael.lead}</p>
            {/* One person and his agents: said right under the opening line, where it is hard to miss. */}
            <p data-testid="why-me-solo" className="mt-3 font-serif text-xl leading-snug text-coral md:text-2xl">
              {michael.solo}
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-white/70">{michael.career}</p>
            <p className="mt-3 text-[16px] font-semibold text-white">{michael.thesis}</p>
          </figcaption>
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
