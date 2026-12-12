import type { ReactNode } from 'react'
import { factoryDetailed as factory } from '@/content'
import type { DetailedStation, FactoryIcon } from '@/content'

/** The original's ink. The accent is the site's coral, so the drawing sits in the site palette. */
const INK = '#1B2840'

const icons: Record<FactoryIcon, ReactNode> = {
  intake: (
    <>
      <path d="M5 22l5-14h20l5 14v10H5z" />
      <path d="M5 22h9l2 5h8l2-5h9" />
    </>
  ),
  spec: (
    <>
      <path d="M9 4h16l7 7v25H9z" />
      <path d="M25 4v7h7" />
      <path d="M14 23l5 5 8-10" />
    </>
  ),
  build: (
    <>
      <rect x="4" y="5" width="13" height="11" />
      <rect x="23" y="5" width="13" height="11" />
      <rect x="4" y="24" width="13" height="11" />
      <rect x="23" y="24" width="13" height="11" />
      <path d="M10.5 16v8M29.5 16v8" />
    </>
  ),
  verify: (
    <>
      <path d="M20 4l14 5v10c0 9-6 14-14 17C12 33 6 28 6 19V9z" />
      <path d="M13 20l5 5 9-10" />
    </>
  ),
  ship: (
    <>
      <path d="M5 13l15-8 15 8v15l-15 8-15-8z" />
      <path d="M5 13l15 8 15-8M20 21v15" />
    </>
  ),
  operate: <path d="M3 21h8l4-11 7 22 5-15 2 4h8" />,
}

/** `onInfo` puts a small round "i" beside the station's name. Only Operate gets one: it opens the governance matrix. */
function Station({ station, onInfo }: { station: DetailedStation; onInfo?: () => void }) {
  const phase = station.phase ? factory.phases[station.phase] : null

  return (
    <li
      data-testid="detailed-station"
      // A gate is a thick coral edge after the station: under it when stacked, to its right in a row.
      className={`flex flex-col gap-2 bg-white px-4 py-5 ${
        station.gate ? 'shadow-[inset_0_-5px_0_#A8352A] sm:shadow-[inset_-5px_0_0_#A8352A]' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="text-[34px] font-bold leading-none tracking-tight">{station.number}</span>
        <svg
          viewBox="0 0 40 40"
          aria-hidden="true"
          className="h-8 w-8"
          fill="none"
          stroke={INK}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icons[station.icon]}
        </svg>
      </div>
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-sans text-[20px] font-bold leading-tight">{station.name}</h4>
        {onInfo && (
          <button
            type="button"
            aria-label={factory.operateInfo}
            aria-haspopup="dialog"
            onClick={onInfo}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-coral font-heading text-[17px] italic leading-none text-coral transition-colors duration-hover hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2"
          >
            <span aria-hidden="true">i</span>
          </button>
        )}
      </div>
      {/* Below the six-column layout the bands are gone, so each station carries its own tag. */}
      {phase && (
        <span
          className={`self-start border-2 border-[#1B2840] px-1.5 py-px text-[13px] font-mono uppercase tracking-[0.1em] xl:hidden ${
            station.phase === 'delivery' ? 'bg-[#1B2840] text-white' : 'bg-[#E3ECD9]'
          }`}
        >
          {phase.name}
        </span>
      )}
      <p className="text-[16px] leading-snug text-[#1B2840]">{station.line}</p>
      <p className="bg-[#E3ECD9] px-2 py-1.5 font-mono text-[13.5px] font-medium leading-normal">
        {station.parts.map((part) => (
          <span key={part} className="block">
            {part}
          </span>
        ))}
      </p>
      {station.gate && (
        <p data-testid="detailed-gate" className="mt-auto bg-red px-2 py-1.5 text-[14px] font-bold leading-tight text-white">
          {station.gate}
        </p>
      )}
    </li>
  )
}

/**
 * Michael's full "The software factory" drawing, rebuilt in React so it scales.
 * A white card with the original's black ink; the accent is the site's coral.
 * Headings stay sans, as in the original (the site's own headings are serif).
 * It opens in a modal from the simplified drawing, and the modal carries the title.
 * Six columns on wide screens, three on tablets, one on phones.
 */
export function SoftwareFactoryDetailed({ onOperateInfo, className = '' }: { onOperateInfo?: () => void; className?: string }) {
  const { discovery, delivery } = factory.phases

  return (
    <figure
      aria-label={factory.label}
      data-testid="software-factory-detailed"
      className={`rounded-panel bg-white p-4 text-left font-sans text-[#1B2840] shadow-subtle sm:p-6 md:p-8 ${className}`.trim()}
    >
      {/* Title, lede and legend */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <p className="max-w-2xl text-[17px] leading-snug md:text-[19px]">{factory.lede}</p>
        <ul className="flex shrink-0 flex-wrap gap-x-5 gap-y-2 text-[15px] font-bold" aria-label="Legend">
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3.5 w-3.5 bg-[#1B2840]" />
            {factory.legend.station}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3.5 w-3.5 bg-red" />
            {factory.legend.gate}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3.5 w-3.5 border border-[#1B2840] bg-[#E3ECD9]" />
            {factory.legend.part}
          </li>
        </ul>
      </div>

      <div className="mt-8 md:mt-10">
        {/* Sawtooth roof */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 52"
          preserveAspectRatio="none"
          className="block h-6 w-full md:h-10"
        >
          <path fill={INK} d="M0 52V6l200 46V6l200 46V6l200 46V6l200 46V6l200 46V6l200 46z" />
        </svg>

        {/* Control room */}
        <div className="flex flex-col gap-3 bg-[#1B2840] px-4 py-4 text-white lg:flex-row lg:items-center lg:gap-4 lg:px-5">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 lg:flex-1">
            <span className="whitespace-nowrap text-[20px] font-bold">{factory.controlRoom.name}</span>
            <span className="text-[16px] text-[#F6F5EF]">{factory.controlRoom.line}</span>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label={factory.controlRoom.name}>
            {factory.controlRoom.chips.map((chip) => (
              <li key={chip} className="border border-[#F6F5EF] px-2.5 py-1 text-[15px]">
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-[3px] border-t-0 border-[#1B2840]">
          {/* Bands: Discovery over stations 01–02, Delivery over 03–05 */}
          <div className="hidden grid-cols-6 pt-3 xl:grid">
            <div className="col-span-2 mx-2 flex items-baseline gap-3 border-[3px] border-[#1B2840] bg-[#E3ECD9] px-3 py-2">
              <span className="text-[19px] font-bold tracking-wide">{discovery.name}</span>
              <span className="text-[16px] text-[#1B2840]">{discovery.line}</span>
            </div>
            <div className="col-span-3 mx-2 flex items-baseline gap-3 border-[3px] border-[#1B2840] bg-[#1B2840] px-3 py-2 text-white">
              <span className="text-[19px] font-bold tracking-wide">{delivery.name}</span>
              <span className="text-[16px] text-[#F6F5EF]">{delivery.line}</span>
            </div>
          </div>

          {/* The line: six stations. The 1px gaps show the grey behind as dividers. */}
          <ol className="grid grid-cols-1 gap-px bg-[#1B2840] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {factory.stations.map((station) => (
              <Station
                key={station.number}
                station={station}
                onInfo={station.icon === 'operate' ? onOperateInfo : undefined}
              />
            ))}
          </ol>

          {/* Main arrow, and the loop back */}
          <div className="bg-white px-3 pb-3 pt-3 xl:pt-0">
            <div aria-hidden="true" className="flex items-center">
              <span className="h-4 w-4 shrink-0 bg-red" />
              <span className="h-2 flex-1 bg-[#1B2840]" />
              <svg viewBox="0 0 20 24" className="block h-6 w-5 shrink-0">
                <path fill={INK} d="M0 0l20 12L0 24z" />
              </svg>
            </div>
            <div className="mt-2 flex items-center gap-3 text-[15px] font-bold text-coral md:text-[17px]">
              <svg aria-hidden="true" viewBox="0 0 20 24" className="block h-5 w-4 shrink-0">
                <path fill="currentColor" d="M20 0L0 12l20 12z" />
              </svg>
              <span aria-hidden="true" className="hidden flex-1 border-t-[3px] border-dashed border-coral sm:block" />
              <span className="flex-1 text-center sm:flex-none">{factory.loop}</span>
              <span aria-hidden="true" className="hidden flex-1 border-t-[3px] border-dashed border-coral sm:block" />
              <span aria-hidden="true" className="h-5 w-[3px] shrink-0 bg-red" />
            </div>
          </div>

          {/* Foundations */}
          <ul className="grid gap-3 bg-white px-3 pb-3 md:grid-cols-3" aria-label="Foundations">
            {factory.foundations.map((foundation) => (
              <li key={foundation.name} data-testid="detailed-foundation" className="border-t-4 border-[#1B2840] bg-[#E3ECD9] px-4 py-3.5">
                <b className="mb-1 block text-[19px] font-bold">{foundation.name}</b>
                <span className="text-[16px] leading-snug text-[#1B2840]">{foundation.line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Levers */}
      <div className="mt-8 md:mt-10">
        <h3 className="mb-4 font-sans text-[22px] font-bold tracking-tight md:text-[24px]">{factory.leversHeading}</h3>
        <ol className="grid gap-x-5 gap-y-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {factory.levers.map((lever) => (
            <li key={lever.name} data-testid="detailed-lever" className="border-t-4 border-coral pt-2.5">
              <b className="mb-1 block text-[18px] font-bold leading-tight">{lever.name}</b>
              <span className="block text-[15.5px] leading-snug text-[#1B2840]">{lever.line}</span>
              <span className="mt-1 block text-[14.5px] font-bold">{lever.watch}</span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  )
}
