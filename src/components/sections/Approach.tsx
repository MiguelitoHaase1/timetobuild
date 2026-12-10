import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { DeliverableArt } from '../ui/DeliverableArt'
import { DiscoveryModal } from '../ui/DiscoveryModal'
import { TeamConstellationModal } from '../ui/TeamConstellationModal'
import { ServiceModelModal } from '../ui/ServiceModelModal'
import { approach, michael } from '@/content'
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
    <section ref={sectionRef} id="approach" data-testid="deliverables-section" className="sheet scroll-mt-16 bg-cream-panel px-6 pb-24 pt-24 md:pb-32 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          {/* Michael's face by "What I deliver", so the "I" has a person behind it. Tap it to read who he is. */}
          <a
            href="#about"
            aria-label="About Michael Haase"
            title="About Michael Haase"
            className="group mx-auto mb-5 block w-fit rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
          >
            <img
              src={michael.photo}
              alt=""
              width={72}
              height={72}
              className="h-[72px] w-[72px] rounded-full object-cover ring-2 ring-white shadow-subtle transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
            />
          </a>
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
                    <span className="block font-heading text-5xl font-semibold leading-none text-coral">{card.number}</span>
                  </p>
                  <div className="border-b border-border-light bg-white px-3 pb-2 pt-4 transition-colors duration-300 group-hover:bg-coral-light group-focus-within:bg-coral-light">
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
                      className="mt-auto flex items-center justify-between pt-7 text-[15px] font-semibold text-text-secondary transition-colors duration-300 group-hover:text-coral group-focus-within:text-coral"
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
