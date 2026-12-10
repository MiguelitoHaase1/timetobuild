import { ReactNode } from 'react'
import { teamOs } from '@/content'
import type { TeamOsCadence, TeamOsIcon, TeamOsRow } from '@/content/teamOs'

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
  // Continuous improvement: a loop that keeps turning, with an arrow going up inside it.
  improve: (
    <>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
      <path d="M12 15.5v-7M9 11.5l3-3 3 3" />
    </>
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
      data-icon={name}
      className={`shrink-0 text-coral ${className}`}
    >
      {icons[name]}
    </svg>
  )
}

const labelClass = 'flex items-center gap-2 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-coral'

const cadenceLabel = Object.fromEntries(teamOs.cadences.map((c) => [c.key, c.label])) as Record<TeamOsCadence, string>

/**
 * The nine discovery rituals, all visible at once.
 *
 * - Wide screens: a table. The product team's three jobs are rows, the three rhythms are columns.
 * - Smaller screens: one block per job, and each card carries its own rhythm.
 */
export function TeamOsGrid() {
  return (
    <div
      data-testid="team-os-grid"
      className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-[150px_repeat(3,minmax(0,1fr))]"
    >
      {/* Column headings. Below the table layout each card names its rhythm instead. */}
      <span aria-hidden="true" className="hidden lg:block" />
      {teamOs.cadences.map((cadence) => (
        <p key={cadence.key} data-testid="team-os-cadence" className={`${labelClass} hidden lg:flex`}>
          <Icon name={cadence.key} className="h-5 w-5" />
          {cadence.label}
        </p>
      ))}

      {teamOs.rows.map((row, rowIndex) => (
        <div key={row.label} role="group" aria-label={row.label} className="contents">
          <h3 className={`${labelClass} md:col-span-3 lg:col-span-1 lg:mt-0 lg:self-center ${rowIndex > 0 ? 'mt-5' : ''}`}>
            <Icon name={row.icon} className="h-5 w-5" />
            {row.label}
          </h3>
          {row.products.map((product) => (
            <article
              key={product.number}
              data-testid="team-os-product"
              data-cadence={product.cadence}
              className="h-full rounded-panel border border-border-light bg-white p-4 shadow-subtle sm:p-5"
            >
              <div className="mb-3 flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-panel text-[13px] font-semibold tabular-nums text-text-primary">
                  {product.number}
                </span>
                <Icon name={product.icon} />
              </div>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-coral lg:hidden">
                {cadenceLabel[product.cadence]}
              </p>
              <h4 className="mb-1.5 font-sans text-[18px] font-semibold leading-snug text-text-primary">{product.title}</h4>
              <p className="text-[15px] leading-relaxed text-text-secondary">{product.description}</p>
            </article>
          ))}
        </div>
      ))}
    </div>
  )
}
