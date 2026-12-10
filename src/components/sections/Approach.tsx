import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { LineIcon } from '../ui/LineIcon'
import { DiscoveryModal } from '../ui/DiscoveryModal'
import { TeamConstellationModal } from '../ui/TeamConstellationModal'
import { ServiceModelModal } from '../ui/ServiceModelModal'
import { approach } from '@/content'
import { usePrefersReducedMotion, useSectionTracking } from '@/hooks'

type Deliverable = (typeof approach.cards)[number]['icon']

export function Approach() {
  const sectionRef = useSectionTracking('approach')
  const reduceMotion = usePrefersReducedMotion()
  const [open, setOpen] = useState<Deliverable | null>(null)
  const close = () => setOpen(null)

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

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {approach.cards.map((card, index) => (
            <li key={card.number} data-testid="approach-deliverable">
              <Reveal delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-panel border border-border-light bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-coral/60 hover:shadow-[0_22px_44px_-18px_rgba(26,26,26,0.28)] focus-within:-translate-y-1.5 focus-within:border-coral/60 motion-reduce:transform-none md:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-coral transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-within:scale-x-100 motion-reduce:transition-none"
                  />
                  <div className="flex items-start justify-between">
                    <p>
                      <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.18em] text-coral">
                        {approach.cardEyebrow}{' '}
                      </span>
                      <span className="block font-serif text-6xl font-semibold leading-none text-coral">{card.number}</span>
                    </p>
                    <span className="flex h-12 w-12 items-center justify-center rounded-card bg-coral/10 text-coral transition-colors duration-300 group-hover:bg-coral group-hover:text-white">
                      <LineIcon name={card.icon} />
                    </span>
                  </div>
                  <h3 className="mb-3 mt-6 text-[22px] font-semibold leading-tight text-text-primary">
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
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-within:translate-x-1.5 motion-reduce:transition-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 12h16M14 6l6 6-6 6" />
                    </svg>
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* How an engagement runs: three steps on one line. Down the side on phones, across on wider screens. */}
        <div className="relative mx-auto mt-16 max-w-4xl md:mt-20">
          {/* The line draws itself once, from the first step to the last. */}
          <motion.span
            aria-hidden="true"
            data-testid="engagement-line"
            initial={reduceMotion ? false : { scaleX: 0, scaleY: 0 }}
            whileInView={{ scaleX: 1, scaleY: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-3 left-[7px] top-2 w-px origin-top-left bg-coral/40 md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto"
          />
          <ol aria-label={approach.engagementLabel} className="grid gap-7 md:grid-cols-3 md:gap-8">
            {approach.engagement.map((item, index) => (
              <li key={item.step} data-testid="engagement-step" className="group relative pl-9 md:pl-0 md:pt-8">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-2 border-coral transition-all duration-300 group-hover:scale-125 motion-reduce:transform-none md:top-0 ${
                    index === 0 ? 'bg-coral' : 'bg-white group-hover:bg-coral'
                  }`}
                />
                <Reveal delay={0.25 + index * 0.25}>
                  <p className="font-serif text-[22px] font-semibold leading-tight text-text-primary">{item.step}</p>
                  <p className="mt-1.5 text-[16px] leading-relaxed text-text-primary/75">{item.line}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <DiscoveryModal isOpen={open === 'discovery'} onClose={close} />
      <TeamConstellationModal isOpen={open === 'team'} onClose={close} />
      <ServiceModelModal isOpen={open === 'service'} onClose={close} />
    </section>
  )
}
