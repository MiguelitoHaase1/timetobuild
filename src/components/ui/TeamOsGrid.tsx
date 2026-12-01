import { ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import { useInView, useMotionValueEvent, useScroll } from 'framer-motion'
import { stepForProgress, teamOs } from '@/content'
import type { TeamOsCadence, TeamOsIcon, TeamOsRow } from '@/content/teamOs'
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks'

/** Stroke icons drawn on a 24px grid, so they share one weight and colour. */
const icons: Record<TeamOsIcon | TeamOsRow['icon'] | TeamOsCadence, ReactNode> = {
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  retro: (
    <>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
  chat: (
    <>
      <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
      <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  trend: (
    <>
      <path d="M22 7 13.5 15.5 8.5 10.5 2 17" />
      <path d="M16 7h6v6" />
    </>
  ),
  heart: (
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  ),
  checklist: <path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8" />,
  team: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  presentation: (
    <>
      <path d="M2 3h20" />
      <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
      <path d="m7 21 5-5 5 5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z" />
    </>
  ),
  cap: (
    <>
      <path d="M22 10 12 5 2 10l10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6" />
    </>
  ),
  person: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  week: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  quarter: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
    </>
  ),
  always: (
    <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z" />
  ),
}

function Icon({ name, className = 'h-6 w-6' }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 text-coral ${className}`}
    >
      {icons[name]}
    </svg>
  )
}

const labelClass = 'flex items-center gap-2 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-coral'

// Tailwind only ships classes it can read in full, so the grid positions are spelled out.
const colStart = ['lg:col-start-2', 'lg:col-start-3', 'lg:col-start-4'] as const
const rowStart = ['lg:row-start-2', 'lg:row-start-3', 'lg:row-start-4'] as const

const cadenceKeys = teamOs.cadences.map((c) => c.key) as readonly TeamOsCadence[]

interface CadenceLabelProps {
  cadence: TeamOsCadence
  index: number
  label: string
  shown: boolean
  watch: boolean
  onSeen: (cadence: TeamOsCadence) => void
  transition: string
}

/** A rhythm heading. In the stacked layout it also tells the grid when its cards scroll into view. */
function CadenceLabel({ cadence, index, label, shown, watch, onSeen, transition }: CadenceLabelProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -18% 0px' })

  useEffect(() => {
    if (watch && inView) onSeen(cadence)
  }, [watch, inView, cadence, onSeen])

  return (
    <p
      ref={ref}
      data-cadence={cadence}
      data-revealed={shown}
      style={{ order: (index + 1) * 10 }}
      className={`${labelClass} mt-6 sm:col-span-3 lg:col-span-1 lg:row-start-1 lg:mt-0 ${colStart[index]} ${transition} ${
        shown ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Icon name={cadence} className="h-5 w-5" />
      {label}
    </p>
  )
}

/**
 * The nine Team OS products, told as a scroll story.
 *
 * It opens on the three roles an executive has with a team. Scrolling on adds what happens
 * every week, then every quarter, then what is always on.
 *
 * - Wide screens: the grid pins while the columns arrive (roles are rows, rhythms are columns).
 * - Small screens: it stacks by rhythm, and each rhythm fades in as it scrolls into view.
 * - Reduced motion: everything shows at once.
 *
 * All nine products are in the DOM from the start, whatever is showing.
 */
export function TeamOsGrid() {
  const reducedMotion = usePrefersReducedMotion()
  const wide = useMediaQuery('(min-width: 1024px)')
  const tall = useMediaQuery('(min-height: 730px)')
  const pinned = wide && tall && !reducedMotion

  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const [pinStep, setPinStep] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (progress) => setPinStep(stepForProgress(progress)))

  const [seen, setSeen] = useState<readonly TeamOsCadence[]>([])
  const markSeen = useCallback(
    (cadence: TeamOsCadence) => setSeen((current) => (current.includes(cadence) ? current : [...current, cadence])),
    []
  )

  const isShown = (cadence: TeamOsCadence) => {
    if (reducedMotion) return true
    if (pinned) return cadenceKeys.indexOf(cadence) < pinStep
    return seen.includes(cadence)
  }
  const step = cadenceKeys.filter(isShown).length
  const transition = reducedMotion ? '' : 'transition-[opacity,transform] duration-500 ease-out'
  // A wide but short window cannot pin. There the columns arrive one after the other on a timer.
  const columnDelay = wide && !pinned ? 450 : 0

  return (
    <div
      ref={trackRef}
      data-testid="team-os-track"
      data-mode={reducedMotion ? 'static' : pinned ? 'pinned' : 'flow'}
      data-step={step}
      style={pinned ? { height: '240vh' } : undefined}
    >
      <div className={pinned ? 'sticky top-[88px]' : undefined}>
        {pinned && (
          <div aria-hidden="true" className="mb-5 flex items-center justify-between gap-6">
            <p className="font-serif text-xl text-text-primary">{teamOs.steps[step].caption}</p>
            <ol className="flex items-center gap-2">
              {teamOs.steps.map((item, index) => (
                <li
                  key={item.label}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors duration-300 ${
                    index === step
                      ? 'bg-coral text-white'
                      : index < step
                        ? 'bg-coral/15 text-coral'
                        : 'bg-white text-text-muted'
                  }`}
                >
                  {item.label}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-[170px_repeat(3,minmax(0,1fr))]">
          {teamOs.cadences.map((cadence, index) => (
            <CadenceLabel
              key={cadence.key}
              cadence={cadence.key}
              index={index}
              label={cadence.label}
              shown={isShown(cadence.key)}
              watch={!pinned && !reducedMotion}
              onSeen={markSeen}
              transition={transition}
            />
          ))}

          {teamOs.rows.map((row, rowIndex) => (
            <div key={row.label} role="group" aria-label={row.label} className="contents">
              <h4
                style={{ order: rowIndex }}
                className={`${labelClass} rounded-panel border border-border-light bg-white px-4 py-3 lg:col-start-1 lg:self-center lg:border-0 lg:bg-transparent lg:p-0 ${rowStart[rowIndex]}`}
              >
                <Icon name={row.icon} className="h-5 w-5" />
                {row.label}
              </h4>
              {row.products.map((product) => {
                const column = cadenceKeys.indexOf(product.cadence)
                const shown = isShown(product.cadence)
                return (
                  <div
                    key={product.number}
                    data-testid="team-os-product"
                    data-cadence={product.cadence}
                    data-revealed={shown}
                    style={{ order: (column + 1) * 10 + 1 + rowIndex }}
                    className={`relative h-full ${colStart[column]} ${rowStart[rowIndex]}`}
                  >
                    {/* The empty slot this card will fill */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 hidden rounded-panel border border-dashed border-border-medium lg:block ${transition} ${
                        shown ? 'opacity-0' : 'opacity-100'
                      }`}
                    />
                    <div
                      style={{ transitionDelay: shown ? `${column * columnDelay + rowIndex * 90}ms` : '0ms' }}
                      className={`relative h-full ${transition} ${shown ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
                    >
                      <article className="h-full rounded-panel border border-border-light bg-white p-5 shadow-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-coral/60">
                        <div className="mb-3 flex items-start justify-between">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-panel text-[13px] font-semibold tabular-nums text-text-primary">
                            {product.number}
                          </span>
                          <Icon name={product.icon} />
                        </div>
                        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-coral lg:hidden">
                          {row.label}
                        </p>
                        <h5 className="mb-1.5 text-[19px] font-semibold leading-snug text-text-primary">
                          {product.title}
                        </h5>
                        <p className="text-[15px] leading-relaxed text-text-secondary">{product.description}</p>
                      </article>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
