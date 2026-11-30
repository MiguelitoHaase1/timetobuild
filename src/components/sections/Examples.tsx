import { useState } from 'react'
import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { ADPResearchThumbnail } from '../ui/ADPResearchThumbnail'
import { ADPResearchModal } from '../ui/ADPResearchModal'
import { impact } from '@/content'
import { useSectionTracking } from '@/hooks'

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

        </div>
      </section>

      <ADPResearchModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
