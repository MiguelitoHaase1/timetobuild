import { useState } from 'react'
import { DeliverableArt } from '@/components/ui/DeliverableArt'
import { DiscoveryModal } from '@/components/ui/DiscoveryModal'
import { OutcomeArt, type OutcomeArtName } from '@/components/ui/OutcomeArt'
import { ServiceModelModal } from '@/components/ui/ServiceModelModal'
import { TeamConstellationModal } from '@/components/ui/TeamConstellationModal'
import { ToolLogos } from '@/components/ui/ToolLogos'
import { approach, approachVideo, impact, michael, outcomesVideo, problem, problemVideo, shift } from '@/content'
import { Factory } from './Factory'
import { Flow } from './Flow'
import { HeadsetCover, HundredCover, PileCover } from './covers'
import { Section } from './Section'

/** The situation: everyone is building a software factory. */
export function Observation() {
  return (
    <Section id="why" testId="why-section" trackAs="shift" part="O. Observation" label={shift.label} heading={shift.heading} sentence={shift.sentence} explore={shift.expand}>
      <p className="ln-measure">{shift.introduction}</p>
      <Factory />
      <ToolLogos label={shift.toolsLabel} limit={6} />
    </Section>
  )
}

/** The problem: the factory builds everything it is fed, and the business pays for it. */
export function Hypothesis() {
  const lead = problem.heading.slice(0, problem.heading.length - problem.punch.length)
  return (
    <Section
      id="problem"
      testId="problem-section"
      trackAs="problem"
      part="H. Hypothesis"
      label={problem.label}
      heading={<>{lead}<em>{problem.punch}</em></>}
      sentence={problem.sentence}
      explore={problem.expand}
      video={problemVideo}
      cover={<PileCover />}
    >
      <p className="ln-measure">{problem.introduction}</p>
      <Flow />
      <p className="ln-h3">{problem.verdict}</p>
    </Section>
  )
}

type Deliverable = (typeof approach.cards)[number]['icon']

/** The approach: three things change. Each row opens the detail behind it. */
export function Method() {
  const [open, setOpen] = useState<Deliverable | null>(null)
  const close = () => setOpen(null)
  const [delivery, discovery] = approach.statement

  return (
    <>
      <Section
        id="approach"
        testId="deliverables-section"
        trackAs="approach"
        part="M. Method"
        label={approach.label}
        heading={<span data-testid="approach-statement">{delivery} {discovery.slice(0, discovery.length - approach.punch.length)}<em>{approach.punch}</em></span>}
        sentence={approach.sentence}
        explore={approach.expand}
        video={approachVideo}
        cover={<HundredCover />}
      >
        <div className="flex items-center gap-5">
          {/* Michael's face over the three changes. Tap it to read who he is. */}
          <a href="#about" aria-label="About Michael Haase" title="About Michael Haase" className="shrink-0 border border-ink">
            <img src={michael.photo} alt="" width={72} height={72} className="ln-photo block h-[72px] w-[72px] object-cover" />
          </a>
          <p className="ln-h3">{approach.leadIn}</p>
        </div>

        <ol className="ln-rows mt-0">
          {approach.cards.map((card) => (
            <li key={card.number} data-testid="approach-deliverable" className="ln-row ln-row--open gap-x-10 gap-y-4 py-6">
              <div className="w-full max-w-[250px] shrink-0">
                <p className="font-mono text-[14px]">M{card.number}</p>
                <DeliverableArt name={card.icon} className="mt-1" />
              </div>
              <div className="ln-row__text flex flex-col items-start gap-4">
                <h3 className="ln-h3">
                  {/* The whole row is the button: its ::after covers the row. */}
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-describedby={`deliverable-${card.number}-open`}
                    onClick={() => setOpen(card.icon)}
                    className="text-left font-[inherit] after:absolute after:inset-0 after:content-['']"
                  >
                    {card.title}
                  </button>
                </h3>
                {/* What changes: how it is today, and how it is after the work. */}
                <dl className="grid max-w-[620px] grid-cols-[4.5rem_minmax(0,1fr)] gap-y-2">
                  <dt className="pt-1 font-mono text-[14px]">{approach.todayLabel}</dt>
                  <dd className="ln-note">{card.today}</dd>
                  <dt className="pt-1 font-mono text-[14px]">{approach.afterLabel}</dt>
                  <dd>{card.after}</dd>
                </dl>
                <p id={`deliverable-${card.number}-open`} data-testid="approach-open-hint" className="ln-mono ln-link">
                  {card.open} <span aria-hidden="true">→</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <DiscoveryModal isOpen={open === 'discovery'} onClose={close} />
      <TeamConstellationModal isOpen={open === 'team'} onClose={close} />
      <ServiceModelModal isOpen={open === 'service'} onClose={close} />
    </>
  )
}

const drawings: Record<(typeof impact.milestones)[number]['icon'], OutcomeArtName> = { shield: 'defend', growth: 'revenue' }

/** The outcomes: what the client gains. */
export function Results() {
  return (
    <Section id="impact" testId="outcomes-section" trackAs="examples" part="R. Results" label={impact.label} heading={impact.heading} sentence={impact.sentence} explore={impact.expand} video={outcomesVideo} cover={<HeadsetCover />}>
      <ol aria-label={impact.label} className="ln-pair mt-0 gap-y-8">
        {impact.milestones.map((milestone, index) => (
          <li key={milestone.when} data-testid="outcome" className={index === 0 ? 'border-t-0 pt-0' : 'max-[780px]:mt-2 min-[781px]:border-t-0 min-[781px]:pt-0'}>
            <p className="ln-label ln-label--ink !mt-0">R{index + 1}</p>
            <OutcomeArt name={drawings[milestone.icon]} className="mx-auto my-4 max-w-[420px]" />
            <h3 className="ln-h3">{milestone.when}</h3>
            <p className="ln-note">{milestone.what}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
