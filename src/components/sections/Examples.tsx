import { useState } from 'react'
import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { ADPResearchThumbnail } from '../ui/ADPResearchThumbnail'
import { ADPResearchModal } from '../ui/ADPResearchModal'
import { impact, lovable } from '@/content'
import { useSectionTracking } from '@/hooks'

/** Index of the "Custom Apps" capability, the one people build in Lovable. */
const CUSTOM_APPS_INDEX = 1

export function Examples() {
  const sectionRef = useSectionTracking('examples')
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <section ref={sectionRef} id="impact" className="scroll-mt-16 bg-cream px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="mb-4">{impact.eyebrow}</Eyebrow>
            <SectionHeading level={2} centered className="section-heading mb-6">
              {impact.heading}
            </SectionHeading>
            <div className="space-y-4 text-lg leading-relaxed text-text-secondary md:text-xl">
              {impact.introduction.map((paragraph) => (
                <p key={paragraph} className="text-inherit">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* What happens, and when */}
          <ol className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
            {impact.milestones.map((milestone, index) => (
              <li key={milestone.when}>
                <Reveal delay={index * 0.08} className="h-full">
                  <div className="h-full border-t-2 border-coral bg-white px-6 py-6 shadow-subtle rounded-b-panel">
                    <p className="font-serif text-[34px] font-semibold leading-none text-text-primary">
                      {milestone.when}
                    </p>
                    <p className="mt-3 text-[16px] leading-relaxed text-text-secondary">{milestone.what}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-14">
            <ADPResearchThumbnail onClick={() => setIsModalOpen(true)} />
          </Reveal>

          {/* What people build */}
          <Reveal className="mt-20">
            <h3 className="mb-8 text-center text-[26px] font-semibold text-text-primary">
              {impact.capabilitiesHeading}
            </h3>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {impact.capabilities.map((capability, index) => (
                <li
                  key={capability.title}
                  className="rounded-panel border border-border-light bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-coral/60"
                >
                  <div className="mb-4 flex h-10 items-center">
                    {index === CUSTOM_APPS_INDEX ? (
                      <img src={lovable.icon} alt="Lovable logo" className="h-8 w-8" />
                    ) : (
                      <span aria-hidden="true" className="text-3xl">
                        {capability.icon}
                      </span>
                    )}
                  </div>
                  <h4 className="mb-2 font-sans text-[16px] font-semibold text-text-primary">{capability.title}</h4>
                  <p className="text-[14px] leading-relaxed text-text-secondary">{capability.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <ADPResearchModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
