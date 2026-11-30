import { ContactCTA } from '../ui/ContactCTA'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { contact, site } from '@/content'
import { useSectionTracking } from '@/hooks'

export function Contact() {
  const sectionRef = useSectionTracking('contact')

  return (
    <section ref={sectionRef} id="contact" className="scroll-mt-16 bg-text-primary px-6 pt-24 md:pt-32">
      <Reveal className="mx-auto max-w-4xl text-center">
        <SectionHeading level={2} centered className="section-heading mb-5 text-white">
          {site.closingHeading}
        </SectionHeading>
        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-white/70">{site.closingBody}</p>
        <ContactCTA />
      </Reveal>

      <footer className="mx-auto mt-24 max-w-6xl border-t border-white/10 py-8 text-[13px] leading-relaxed text-white/50">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <p className="flex-shrink-0">
            © {new Date().getFullYear()} {site.name} · {contact.name}
          </p>
          <p className="max-w-xl md:text-right">{site.independence}</p>
        </div>
      </footer>
    </section>
  )
}
