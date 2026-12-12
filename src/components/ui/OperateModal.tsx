import { useState } from 'react'
import { PortalDialog } from './PortalDialog'
import { softwareFactory } from '@/content'
import type { OperateTier } from '@/content'

const copy = softwareFactory.operate
const INK = '#1B2840'

/** One ink, darker as IT carries more of it. Sunset has no fill: it is a dashed square. */
const tierColor: Record<OperateTier, string | undefined> = {
  sunset: undefined,
  self: 'rgba(27, 40, 64, 0.05)',
  supported: 'rgba(27, 40, 64, 0.16)',
  governed: 'rgba(27, 40, 64, 0.3)',
  it: 'rgba(27, 40, 64, 0.44)',
}

/** The triage matrix: mission criticality against reach, with the tier's rules beside it. */
export function OperateMatrix() {
  const [pick, setPick] = useState<OperateTier>('self')
  const tier = copy.tiers[pick]
  const sunset = pick === 'sunset'

  return (
    <div data-testid="operate-matrix">
      <div role="group" aria-label="Tiers" className="flex flex-wrap gap-2">
        {copy.order.map((key, index) => {
          const on = pick === key
          return (
            <button
              key={key}
              type="button"
              aria-pressed={on}
              data-tier={key}
              onClick={() => setPick(key)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border bg-transparent px-3 py-1.5 text-[15px] font-semibold text-text-primary transition-colors duration-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 sm:text-[16px] ${
                on ? 'border-[#1B2840]' : 'border-border-light hover:border-border-medium'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-3 w-3 shrink-0 rounded-full ${key === 'sunset' ? 'border-2 border-dashed border-[#1B2840]' : ''}`}
                style={{ backgroundColor: tierColor[key] }}
              />
              <span className="text-[14px] font-medium tabular-nums text-text-muted">{index}</span>
              {copy.tiers[key].name}
            </button>
          )
        })}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
        <div>
          <div className="flex items-stretch gap-1">
            <span
              aria-hidden="true"
              className="rotate-180 self-center whitespace-nowrap text-[14px] font-bold text-text-primary [writing-mode:vertical-rl] sm:text-[15px]"
            >
              {copy.axisY} →
            </span>
            <div className="grid min-w-0 flex-1 grid-cols-[auto_repeat(3,minmax(0,1fr))] gap-1.5 sm:gap-2">
              {copy.grid.map((row, r) => [
                <span
                  key={`y${r}`}
                  aria-hidden="true"
                  className="flex items-center pr-1 text-[13px] font-semibold text-text-secondary sm:pr-2 sm:text-[14px]"
                >
                  {copy.levelsY[r]}
                </span>,
                ...row.map((cell, c) => {
                  const on = pick === cell
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      data-testid="operate-cell"
                      data-tier={cell}
                      data-on={on ? 'true' : undefined}
                      data-dim={sunset ? 'true' : undefined}
                      aria-pressed={on}
                      aria-label={`${copy.axisY}: ${copy.levelsY[r]}, ${copy.axisX}: ${copy.levelsX[c]}. ${copy.tiers[cell].name}`}
                      onClick={() => setPick(cell)}
                      style={{ backgroundColor: tierColor[cell] }}
                      className={`flex min-h-[60px] items-start justify-center rounded-card px-1 pb-1.5 pt-2.5 text-center text-[13px] font-bold leading-tight text-[#1B2840] transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 sm:min-h-[84px] sm:text-[15px] ${
                        on
                          ? 'z-10 outline outline-[2px] outline-offset-2 outline-[#1B2840]'
                          : sunset
                            ? 'border-2 border-dashed border-[#1B2840] opacity-50 saturate-50'
                            : 'hover:outline hover:outline-1 hover:outline-[#1B2840]'
                      }`}
                    >
                      {copy.tiers[cell].name}
                    </button>
                  )
                }),
              ])}
              <span aria-hidden="true" />
              {copy.levelsX.map((level) => (
                <span
                  key={level}
                  aria-hidden="true"
                  className="pt-1 text-center text-[13px] font-semibold text-text-secondary sm:text-[14px]"
                >
                  {level}
                </span>
              ))}
            </div>
          </div>
          <p aria-hidden="true" className="mt-2 text-center text-[14px] font-bold text-text-primary sm:text-[15px]">
            {copy.axisX} →
          </p>
          <p className="mt-3 text-[15px] text-text-muted">{copy.hint}</p>
        </div>

        <aside
          aria-live="polite"
          data-testid="operate-detail"
          data-tier={pick}
          className="border-t-[1.5px] pt-4"
          style={{ borderTopColor: INK, borderTopStyle: sunset ? 'dashed' : 'solid' }}
        >
          <h3 className="font-heading text-[24px] font-semibold leading-tight text-text-primary">{tier.name}</h3>
          <p className="mt-1 text-[17px] text-text-secondary">{tier.sub}</p>
          <dl className="mt-4">
            {(['secure', 'release', 'support'] as const).map((key) => (
              <div key={key} className="border-t border-border-light py-3">
                <dt className="text-[13px] font-mono uppercase tracking-[0.1em] text-coral">{copy.labels[key]}</dt>
                <dd className="mt-1 text-[17px] leading-snug text-text-primary">{tier[key]}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  )
}

interface OperateModalProps {
  isOpen: boolean
  onClose: () => void
}

/** Opens from the Operate station of the software factory. */
export function OperateModal({ isOpen, onClose }: OperateModalProps) {
  return (
    <PortalDialog isOpen={isOpen} onClose={onClose} title={copy.title} testId="operate">
      <p className="mb-6 max-w-3xl text-[18px] leading-relaxed text-text-secondary sm:text-[19px]">{copy.intro}</p>
      <OperateMatrix />
    </PortalDialog>
  )
}
