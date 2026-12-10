import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { DeliverableArt } from '../ui/DeliverableArt'
import { DiscoveryModal } from '../ui/DiscoveryModal'
import { TeamConstellationModal } from '../ui/TeamConstellationModal'
import { ServiceModelModal } from '../ui/ServiceModelModal'
import { approach } from '@/content'
import { usePrefersReducedMotion, useSectionTracking } from '@/hooks'

type Deliverable = (typeof approach.cards)[number]['icon']

function Arrow({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  )
}

export function Approach() {
  const sectionRef = useSectionTracking('approach')
  const [open, setOpen] = useState<Deliverable | null>(null)
  const close = () => setOpen(null)
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section ref={sectionRef} id="approach" data-testid="deliverables-section" className="sheet scroll-mt-16 bg-cream px-6 pb-36 pt-24 md:pb-48 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="mb-4">{approach.eyebrow}</Eyebrow>
          <SectionHeading level={2} centered className="section-heading mb-6">
            {approach.heading}
          </SectionHeading>
          <p className="text-lg leading-relaxed text-text-secondary md:text-xl">{approach.subheading}</p>
        </Reveal>

        {/* One column on phones and tablets, three across from 1024px. The arrows between the cards make it one sequence. */}
        <ol className="mx-auto mt-14 grid max-w-md gap-10 lg:max-w-none lg:grid-cols-3 lg:gap-8">
          {approach.cards.map((card, index) => (
            <li key={card.number} data-testid="approach-deliverable" className="relative">
              <Reveal delay={index * 0.1} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-panel border border-border-light bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-coral/60 hover:shadow-[0_22px_44px_-18px_rgba(26,26,26,0.28)] focus-within:-translate-y-1.5 focus-within:border-coral/60 motion-reduce:transform-none">
                  <p className="absolute left-6 top-5 z-10 md:left-7">
                    <span className="mb-1 block text-[12px] font-semibold uppercase tracking-[0.18em] text-coral">
                      {approach.cardEyebrow}{' '}
                    </span>
                    <span className="block font-serif text-5xl font-semibold leading-none text-coral">{card.number}</span>
                  </p>
                  <div className="bg-cream-panel px-3 pb-2 pt-4 transition-colors duration-300 group-hover:bg-[#F6EDE6] group-focus-within:bg-[#F6EDE6]">
                    <DeliverableArt name={card.icon} />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="mb-3 text-[22px] font-semibold leading-tight text-text-primary">
                      {/* The whole card is the button: its ::after covers the card. */}
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-describedby={`deliverable-${card.number}-open`}
                        onClick={() => setOpen(card.icon)}
                        className="text-left font-[inherit] after:absolute after:inset-0 after:rounded-panel after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-coral"
                      >
                        {card.title}
                      </button>
                    </h3>
                    <p className="text-[16px] leading-relaxed text-text-secondary">{card.description}</p>
                    {/* The quiet hint that the card opens: a line of text and an arrow that moves on hover. */}
                    <p
                      id={`deliverable-${card.number}-open`}
                      data-testid="approach-open-hint"
                      className="mt-auto flex items-center justify-between pt-7 text-[13px] font-semibold uppercase tracking-[0.14em] text-text-secondary transition-colors duration-300 group-hover:text-coral group-focus-within:text-coral"
                    >
                      {card.open}
                      <Arrow className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-within:translate-x-1.5 motion-reduce:transition-none" />
                    </p>
                  </div>
                </article>
              </Reveal>
              {/* The arrow to the next deliverable: below the card on a phone, beside it on a desktop. */}
              {index < approach.cards.length - 1 && (
                <span
                  aria-hidden="true"
                  data-testid="approach-link"
                  className="pointer-events-none absolute left-1/2 top-full z-10 mt-5 -translate-x-1/2 -translate-y-1/2 lg:left-full lg:top-24 lg:ml-4 lg:mt-0 xl:top-28"
                >
                  <motion.span
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ duration: 0.45, delay: 0.25 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-coral text-white shadow-subtle"
                  >
                    <Arrow className="h-5 w-5 rotate-90 lg:rotate-0" />
                  </motion.span>
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      <DiscoveryModal isOpen={open === 'discovery'} onClose={close} />
      <TeamConstellationModal isOpen={open === 'team'} onClose={close} />
      <ServiceModelModal isOpen={open === 'service'} onClose={close} />
    </section>
  )
}
