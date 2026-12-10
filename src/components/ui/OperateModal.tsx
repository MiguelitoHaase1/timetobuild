import { useState } from 'react'
import { PortalDialog } from './PortalDialog'
import { softwareFactory } from '@/content'
import type { OperateTier } from '@/content'

const copy = softwareFactory.operate
const INK = '#111111'

/** Pastel tier colours, as in the matrix this is a port of. Sunset has no fill: it is a dashed ring. */
const tierColor: Record<OperateTier, string | undefined> = {
  sunset: undefined,
  self: '#F9D99A',
  supported: '#A9C4F5',
  governed: '#CFC3F2',
  it: '#F5A3C7',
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
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border-2 bg-white px-3 py-1.5 text-[13px] font-semibold text-text-primary transition-colors duration-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 sm:text-[14px] ${
                on ? 'border-[#111]' : 'border-border-light hover:border-border-medium'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-3 w-3 shrink-0 rounded-full ${key === 'sunset' ? 'border-2 border-dashed border-[#111]' : ''}`}
                style={{ backgroundColor: tierColor[key] }}
              />
              <span className="text-[12px] font-medium tabular-nums text-text-muted">{index}</span>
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
              className="rotate-180 self-center whitespace-nowrap text-[12px] font-bold text-text-primary [writing-mode:vertical-rl] sm:text-[13px]"
            >
              {copy.axisY} →
            </span>
            <div className="grid min-w-0 flex-1 grid-cols-[auto_repeat(3,minmax(0,1fr))] gap-1.5 sm:gap-2">
              {copy.grid.map((row, r) => [
                <span
                  key={`y${r}`}
                  aria-hidden="true"
                  className="flex items-center pr-1 text-[11px] font-semibold text-text-secondary sm:pr-2 sm:text-[12px]"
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
                      className={`flex min-h-[60px] items-start justify-center rounded-card px-1 pb-1.5 pt-2.5 text-center text-[11px] font-bold leading-tight text-[#111] transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 sm:min-h-[84px] sm:text-[13px] ${
                        on
                          ? 'z-10 shadow-[0_8px_24px_rgba(17,17,17,0.18)] outline outline-[3px] outline-offset-2 outline-[#111]'
                          : sunset
                            ? 'border-2 border-dashed border-[#111] opacity-50 saturate-50'
                            : 'opacity-[0.55] hover:opacity-80'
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
                  className="pt-1 text-center text-[11px] font-semibold text-text-secondary sm:text-[12px]"
                >
                  {level}
                </span>
              ))}
            </div>
          </div>
          <p aria-hidden="true" className="mt-2 text-center text-[12px] font-bold text-text-primary sm:text-[13px]">
            {copy.axisX} →
          </p>
          <p className="mt-3 text-[13px] text-text-muted">{copy.hint}</p>
        </div>

        <aside
          aria-live="polite"
          data-testid="operate-detail"
          data-tier={pick}
          className="border-t-4 pt-4"
          style={{ borderTopColor: tierColor[pick] ?? INK, borderTopStyle: sunset ? 'dashed' : 'solid' }}
        >
          <h3 className="font-heading text-[24px] font-semibold leading-tight text-text-primary">{tier.name}</h3>
          <p className="mt-1 text-[15px] text-text-secondary">{tier.sub}</p>
          <dl className="mt-4">
            {(['secure', 'release', 'support'] as const).map((key) => (
              <div key={key} className="border-t border-border-light py-3">
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-coral">{copy.labels[key]}</dt>
                <dd className="mt-1 text-[15px] leading-snug text-text-primary">{tier[key]}</dd>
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
      <p className="mb-6 max-w-3xl text-[16px] leading-relaxed text-text-secondary sm:text-[17px]">{copy.intro}</p>
      <OperateMatrix />
    </PortalDialog>
  )
}
