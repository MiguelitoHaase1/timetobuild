import { useState } from 'react'
import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { LineIcon } from '../ui/LineIcon'
import { DiscoveryModal } from '../ui/DiscoveryModal'
import { approach, teamOs } from '@/content'
import { useSectionTracking } from '@/hooks'

export function Approach() {
  const sectionRef = useSectionTracking('approach')
  const [discoveryOpen, setDiscoveryOpen] = useState(false)

  return (
    <section ref={sectionRef} id="approach" className="scroll-mt-16 bg-cream-panel px-6 py-24 md:py-32">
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
                <article className="group relative flex h-full flex-col overflow-hidden rounded-panel border border-border-light bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-coral/60 hover:shadow-subtle md:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-coral transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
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
                    {card.title}
                  </h3>
                  <p className="text-[16px] leading-relaxed text-text-secondary">{card.description}</p>
                  {/* Only deliverable 1 opens something: the nine rituals behind the discovery model. */}
                  {card.icon === 'discovery' && (
                    <div className="mt-auto pt-6">
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setDiscoveryOpen(true)}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-coral px-4 py-2 text-[14px] font-semibold text-coral transition-colors duration-hover hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
                    >
                      {teamOs.trigger}
                      <span aria-hidden="true">→</span>
                    </button>
                    </div>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <DiscoveryModal isOpen={discoveryOpen} onClose={() => setDiscoveryOpen(false)} />
    </section>
  )
}
