import { PortalDialog } from './PortalDialog'
import { teamConstellation as copy, teamOs } from '@/content'
import type { TeamOsRow, TeamPersona } from '@/content'

/** The team-wide rituals, read from the nine so the two never drift apart. */
const rituals = (teamOs.rows as readonly TeamOsRow[])
  .flatMap((row) => row.products)
  .filter((product) => (copy.ritualNumbers as readonly string[]).includes(product.number))
  .sort((a, b) => a.number.localeCompare(b.number))

function Persona({ persona, className = '' }: { persona: TeamPersona; className?: string }) {
  return (
    <li
      data-testid="team-persona"
      className={`relative flex flex-col items-center rounded-panel border border-border-light bg-white p-5 text-center shadow-subtle ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-coral font-serif text-[20px] font-semibold tracking-wide text-white ring-4 ring-coral/20"
      >
        {persona.initials}
      </span>
      <h3 className="mt-3 font-sans text-[19px] font-semibold leading-tight text-text-primary">{persona.role}</h3>
      <p className="mt-2 text-[15px] leading-snug text-text-secondary">
        <span className="mr-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">{copy.ownsLabel}</span>
        {persona.owns}
      </p>
      <span
        data-testid="team-builder-badge"
        className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-coral"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3z" />
          <path d="m15 5 4 4" />
        </svg>
        {copy.badge}
      </span>
    </li>
  )
}

interface TeamConstellationModalProps {
  isOpen: boolean
  onClose: () => void
}

/**
 * Deliverable 2: the team as a constellation. Three personas stand around the factory,
 * joined to it and to each other. Nobody sits above anybody. On phones it is a plain stack.
 */
export function TeamConstellationModal({ isOpen, onClose }: TeamConstellationModalProps) {
  const [pm, ux, eng] = copy.personas

  return (
    <PortalDialog isOpen={isOpen} onClose={onClose} title={copy.title} testId="team-constellation">
      <p className="mb-8 max-w-3xl text-[16px] leading-relaxed text-text-secondary sm:text-[17px]">{copy.intro}</p>

      <div data-testid="team-constellation" className="relative">
        {/* The lines: solid to the factory, dashed between the three. Hidden when the layout stacks. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 hidden h-full w-full text-coral md:block"
          fill="none"
          stroke="currentColor"
        >
          <g vectorEffect="non-scaling-stroke" strokeWidth={1.5} opacity={0.55}>
            <path d="M50 50 17 18M50 50 83 18M50 50 50 84" vectorEffect="non-scaling-stroke" />
          </g>
          <g strokeWidth={1} strokeDasharray="4 5" opacity={0.35}>
            <path d="M17 18H83M17 18 50 84M83 18 50 84" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>

        <ul className="relative grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-x-6 md:gap-y-8">
          <Persona persona={pm} className="md:col-start-1 md:row-start-1" />
          <li
            data-testid="team-centre"
            className="order-first flex flex-col items-center justify-center rounded-panel bg-text-primary px-5 py-6 text-center text-white md:order-none md:col-start-2 md:row-start-2 md:mx-auto md:aspect-square md:w-48 md:rounded-full md:p-5"
          >
            <span className="font-serif text-[19px] font-semibold leading-tight">{copy.centre.name}</span>
            <span className="mt-1.5 text-[13px] leading-snug text-white/70">{copy.centre.line}</span>
          </li>
          <Persona persona={ux} className="md:col-start-3 md:row-start-1" />
          <Persona persona={eng} className="md:col-start-2 md:row-start-3" />
        </ul>
      </div>

      <div className="mt-10 border-t border-border-light pt-8">
        <h3 className="font-serif text-[22px] font-semibold leading-tight text-text-primary">{copy.ritualsHeading}</h3>
        <p className="mt-1 text-[15px] text-text-secondary">{copy.ritualsIntro}</p>
        <ol className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {rituals.map((ritual) => (
            <li key={ritual.number} data-testid="team-ritual" className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream-panel text-[12px] font-semibold tabular-nums text-text-primary">
                {ritual.number}
              </span>
              <p className="text-[15px] leading-snug text-text-secondary">
                <b className="block font-semibold text-text-primary">{ritual.title}</b>
                {ritual.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </PortalDialog>
  )
}
