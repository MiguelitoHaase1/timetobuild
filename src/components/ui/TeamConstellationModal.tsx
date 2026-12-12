import { useState } from 'react'
import type { CSSProperties } from 'react'
import { PortalDialog } from './PortalDialog'
import { teamConstellation as copy } from '@/content'
import type { TeamRingKey, TeamRole } from '@/content'

/**
 * Where things stand in the drawing, in percent of the square stage. Wide screens only:
 * on phones the same markup is a plain stacked list.
 */
const RING_RADIUS: Record<TeamRingKey, number> = { factory: 27, customers: 44 }
const AGENTS_RADIUS = 49
const SPOTS: Record<string, { x: number; y: number }> = {
  pm: { x: 26.6, y: 36.5 },
  eng: { x: 73.4, y: 36.5 },
  design: { x: 50, y: 77 },
  fds: { x: 18.9, y: 81.1 },
  fde: { x: 81.1, y: 81.1 },
}
/** Ring names sit on their ring, at the top. */
const RING_LABEL_Y: Record<TeamRingKey, number> = { factory: 23, customers: 6 }

const spot = (x: number, y: number) => ({ '--x': `${x}%`, '--y': `${y}%` }) as CSSProperties
const placed = 'md:absolute md:left-[var(--x)] md:top-[var(--y)] md:-translate-x-1/2 md:-translate-y-1/2'

const allRoles: readonly TeamRole[] = copy.rings.flatMap((ring) => ring.roles)

interface TeamConstellationModalProps {
  isOpen: boolean
  onClose: () => void
}

/**
 * Deliverable 2: the whole team, as roles around the factory.
 * The inner ring runs the factory. The outer ring sits with customers. Every role builds, with its agents.
 * Point at a role, tab to it or tap it: its ring lights up and the panel says what the role owns.
 * What the forward-deployed roles do for each customer is deliverable 3, so it is only pointed at here.
 */
export function TeamConstellationModal({ isOpen, onClose }: TeamConstellationModalProps) {
  const [activeKey, setActiveKey] = useState<string>(allRoles[0].key)
  const activeRing = copy.rings.find((ring) => ring.roles.some((role) => role.key === activeKey)) ?? copy.rings[0]
  const active = allRoles.find((role) => role.key === activeKey) ?? allRoles[0]

  return (
    <PortalDialog isOpen={isOpen} onClose={onClose} title={copy.title} testId="team-constellation">
      <p className="max-w-3xl text-[18px] leading-relaxed text-text-secondary sm:text-[19px]">{copy.intro}</p>
      <p className="mb-6 mt-2 text-[13px] font-mono uppercase tracking-[0.1em] text-text-secondary md:mb-2">{copy.hint}</p>

      <div className="md:grid md:grid-cols-[minmax(0,1fr)_17.5rem] md:items-center md:gap-8">
        <div
          data-testid="team-constellation"
          data-active-ring={activeRing.key}
          className="relative mx-auto w-full md:aspect-square md:max-w-[500px]"
        >
          {/* The rings. The one the picked role belongs to is drawn solid and coral. Not shown on phones. */}
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 hidden h-full w-full overflow-visible md:block" fill="none">
            <g className="origin-center motion-safe:animate-[spin_90s_linear_infinite]">
              <circle cx={50} cy={50} r={AGENTS_RADIUS} stroke="#A8352A" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0.01 5.5" vectorEffect="non-scaling-stroke" opacity={0.7} />
            </g>
            {copy.rings.map((ring) => {
              const lit = ring.key === activeRing.key
              return (
                <circle
                  key={ring.key}
                  data-testid="team-ring"
                  data-ring={ring.key}
                  data-lit={lit ? 'true' : undefined}
                  cx={50}
                  cy={50}
                  r={RING_RADIUS[ring.key]}
                  stroke={lit ? '#A8352A' : '#1B2840'}
                  strokeWidth={lit ? 2 : 1.25}
                  strokeDasharray={lit ? undefined : '5 5'}
                  vectorEffect="non-scaling-stroke"
                  className="transition-[stroke] duration-300"
                />
              )
            })}
          </svg>

          <div
            data-testid="team-centre"
            style={spot(50, 50)}
            className={`mb-5 flex flex-col items-center justify-center rounded-panel bg-text-primary px-5 py-5 text-center text-white md:mb-0 md:aspect-square md:w-[23%] md:rounded-circle md:p-2 ${placed}`}
          >
            <span className="font-heading text-[20px] font-semibold leading-tight md:text-[16px]">{copy.centre.name}</span>
            <span className="mt-1 text-[15px] leading-snug text-white/75 md:hidden">{copy.centre.line}</span>
          </div>

          {copy.rings.map((ring) => {
            const lit = ring.key === activeRing.key
            return (
              <div key={ring.key} role="group" aria-label={ring.name} data-testid="team-group" className="mb-6 last:mb-0 md:mb-0">
                <h3
                  style={spot(50, RING_LABEL_Y[ring.key])}
                  className={`mb-1 font-sans text-[13px] font-mono uppercase tracking-[0.1em] transition-colors duration-300 md:mb-0 md:whitespace-nowrap md:rounded-full md:bg-cream md:px-3 md:py-1 ${
                    lit ? 'text-ember' : 'text-text-secondary'
                  } ${placed}`}
                >
                  {ring.name}
                </h3>
                <p className="mb-3 text-[16px] leading-snug text-text-secondary md:hidden">{ring.line}</p>
                <ul className="grid gap-2 md:block">
                  {ring.roles.map((role) => {
                    const picked = role.key === active.key
                    const at = SPOTS[role.key]
                    return (
                      <li key={role.key} style={spot(at.x, at.y)} className={`md:w-[7.5rem] ${placed}`}>
                        <button
                          type="button"
                          data-testid="team-role"
                          aria-pressed={picked}
                          onClick={() => setActiveKey(role.key)}
                          onMouseEnter={() => setActiveKey(role.key)}
                          onFocus={() => setActiveKey(role.key)}
                          className={`group flex w-full items-center gap-3 rounded-panel border p-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 md:flex-col md:gap-1.5 md:border-transparent md:bg-transparent md:p-1 md:text-center ${
                            picked ? 'border-coral bg-white shadow-subtle md:shadow-none' : 'border-border-light bg-white'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-circle font-heading text-[17px] font-semibold tracking-wide transition-all duration-200 motion-reduce:transform-none md:h-14 md:w-14 ${
                              picked
                                ? 'bg-coral text-white ring-4 ring-coral/25 md:scale-110'
                                : 'border border-border-medium bg-white text-text-primary group-hover:border-coral'
                            }`}
                          >
                            {role.initials}
                          </span>
                          <span className="relative min-w-0 md:bg-sheet md:px-1">
                            <span
                              className={`block font-sans text-[18px] font-semibold leading-tight md:text-[15.5px] ${
                                picked ? 'text-text-primary' : 'text-text-primary md:text-text-secondary'
                              }`}
                            >
                              {role.name}
                            </span>
                            <span className="mt-0.5 block text-[16px] leading-snug text-text-secondary md:hidden">{role.owns}</span>
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}

          <p
            aria-hidden="true"
            style={spot(50, 50 + AGENTS_RADIUS)}
            className={`hidden whitespace-nowrap rounded-full bg-cream px-3 py-1 text-[13px] font-mono uppercase tracking-[0.1em] text-ember md:block ${placed}`}
          >
            {copy.agents}
          </p>
        </div>

        {/* What the picked role owns. Announced to screen readers when it changes. */}
        <div
          data-testid="team-detail"
          aria-live="polite"
          className="mt-6 rounded-panel border border-border-light border-t-[1.5px] border-t-coral bg-white p-5 shadow-subtle md:mt-0 md:p-6"
        >
          <p className="text-[13px] font-mono uppercase tracking-[0.1em] text-ember">{activeRing.name}</p>
          <h3 className="mt-1.5 font-heading text-[23px] font-semibold leading-tight text-text-primary">{active.name}</h3>
          <p className="mt-3 text-[17px] leading-snug text-text-primary">
            <span className="mr-1.5 text-[13px] font-mono uppercase tracking-[0.1em] text-text-secondary">{copy.ownsLabel}</span>
            {active.owns}
          </p>
          <p className="mt-3 border-t border-border-light pt-3 text-[17px] leading-relaxed text-text-secondary">{active.detail}</p>
          <p className="mt-3 text-[16px] leading-snug text-text-secondary">{activeRing.line}</p>
          <span data-testid="team-builder-badge" className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-mono uppercase tracking-[0.1em] text-ember">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3z" />
              <path d="m15 5 4 4" />
            </svg>
            {copy.badge}
          </span>
        </div>
      </div>

      {/* Under the hood: the tool chain. The same tools Michael uses, and the ones he trains people in. */}
      <section data-testid="team-toolchain" aria-labelledby="team-toolchain-heading" className="mt-10 border-t border-border-light pt-8">
        <p className="text-[13px] font-mono uppercase tracking-[0.1em] text-ember">{copy.toolchain.eyebrow}</p>
        <h3 id="team-toolchain-heading" className="mt-1.5 font-heading text-[24px] font-semibold leading-tight text-text-primary">
          {copy.toolchain.heading}
        </h3>
        <div className="mt-3 max-w-3xl space-y-1.5 text-[18px] leading-relaxed text-text-secondary">
          {copy.toolchain.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className="mt-5 text-[17px] font-semibold text-text-primary">{copy.toolchain.anyChain}</p>
        <ul aria-label={copy.toolchain.heading} className="mt-4 grid grid-cols-4 gap-x-2 gap-y-5 sm:grid-cols-6 lg:grid-cols-12">
          {copy.toolchain.tools.map((tool) => (
            <li key={tool.name} className="flex flex-col items-center gap-2 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-light bg-white p-3 shadow-subtle">
                <img src={tool.logo} alt={`${tool.name} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
              </span>
              <span className="text-[14px] font-medium leading-tight text-text-secondary">{tool.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <div data-testid="team-scale" className="mt-8 rounded-panel bg-text-primary px-5 py-5 text-center md:px-8">
        <p className="font-heading text-[20px] font-semibold leading-snug text-white md:text-[20px]">{copy.scale}</p>
        <p className="mt-1.5 text-[16px] leading-snug text-white/75">{copy.serviceNote}</p>
      </div>
    </PortalDialog>
  )
}
