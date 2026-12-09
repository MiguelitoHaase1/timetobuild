import { useState } from 'react'
import type { ReactNode } from 'react'
import { softwareFactory as factory, factoryDetailed } from '@/content'
import type { FactoryIcon, FactoryStation, FactoryZone, FactoryZoneKey } from '@/content'
import { OperateModal } from './OperateModal'
import { DiscoveryModal } from './DiscoveryModal'
import { PortalDialog } from './PortalDialog'
import { SoftwareFactoryDetailed } from './SoftwareFactoryDetailed'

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

function Station({ station, loud }: { station: FactoryStation; loud: boolean }) {
  return (
    <li
      data-testid="factory-station"
      className={`flex min-w-0 flex-1 flex-col justify-between gap-4 rounded-card p-3 sm:p-4 ${
        loud ? 'bg-white/15 text-white' : 'border border-white/15 text-white/80'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={`font-serif font-semibold leading-none tabular-nums ${
            loud ? 'text-[34px] md:text-[44px]' : 'text-[22px] text-white/45 md:text-[26px]'
          }`}
        >
          {station.number}
        </span>
        <svg
          viewBox="0 0 40 40"
          aria-hidden="true"
          className={`shrink-0 ${loud ? 'h-7 w-7 md:h-8 md:w-8' : 'h-5 w-5 text-white/45 md:h-6 md:w-6'}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icons[station.icon]}
        </svg>
      </div>
      <span className={`font-sans font-semibold leading-tight ${loud ? 'text-[20px] md:text-[24px]' : 'text-[15px] md:text-[17px]'}`}>
        {station.name}
      </span>
    </li>
  )
}

/** The small round "i" beside a zone label. */
function InfoButton({ label, loud, onClick }: { label: string; loud: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-haspopup="dialog"
      onClick={onClick}
      className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-serif text-[15px] italic leading-none transition-colors duration-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
        loud
          ? 'border-white/70 text-white hover:bg-white hover:text-coral'
          : 'border-coral text-coral hover:bg-coral hover:text-white'
      }`}
    >
      {/* The loud zone asks to be opened: a slow ring around its button. Still for reduced motion. */}
      {loud && (
        <span
          aria-hidden="true"
          data-testid="factory-info-ring"
          className="pointer-events-none absolute -inset-px hidden rounded-full border border-white/70 motion-safe:block motion-safe:animate-ping [animation-duration:2.4s]"
        />
      )}
      <span aria-hidden="true">i</span>
    </button>
  )
}

// Tailwind only ships classes it can read in full. Width follows the number of stations, with Discovery given extra.
const zoneWidth: Record<FactoryZoneKey, string> = {
  discovery: 'md:flex-[5]',
  delivery: 'md:flex-[6]',
  govern: 'md:flex-[2.4]',
}

function Zone({ zone, onInfo }: { zone: FactoryZone; onInfo?: () => void }) {
  const loud = zone.key === factory.emphasis

  return (
    // A div, not a <section>: the page counts its <section> elements as the chapters of the story.
    <div
      role="region"
      aria-label={zone.name}
      data-testid="factory-zone"
      data-zone={zone.key}
      data-emphasis={loud ? 'true' : undefined}
      className={`relative flex min-w-0 flex-col ${zoneWidth[zone.key]} ${loud ? 'md:-my-5' : ''}`}
    >
      {/* A slow coral glow behind the zone the drawing is about. Still for visitors who ask for less motion. */}
      {loud && (
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-[28px] bg-coral/40 blur-2xl motion-safe:animate-pulse [animation-duration:4s]"
        />
      )}
      <div
        className={`relative flex h-full flex-col gap-4 rounded-panel p-4 transition-all duration-300 motion-reduce:transform-none md:p-5 ${
          loud
            ? 'bg-coral text-white shadow-[0_18px_50px_rgba(217,119,87,0.45)] hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(217,119,87,0.6)]'
            : 'border border-white/15 bg-white/[0.03] hover:border-white/40 hover:bg-white/[0.08]'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <h4
            className={`font-sans font-bold uppercase tracking-[0.16em] ${
              loud ? 'text-[15px] text-white md:text-[17px]' : 'text-[13px] text-white/70'
            }`}
          >
            {zone.name}
          </h4>
          {zone.info && onInfo && <InfoButton label={zone.info} loud={loud} onClick={onInfo} />}
        </div>

        <ol className="flex flex-1 gap-2 md:gap-3">
          {zone.stations.map((station) => (
            <Station key={station.number} station={station} loud={loud} />
          ))}
        </ol>

        {loud && (
          <p
            data-testid="factory-callout"
            className="self-start rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold leading-tight text-coral md:text-[14px]"
          >
            {factory.callout}
          </p>
        )}
      </div>
    </div>
  )
}

/**
 * The software factory in one look: three zones under a sawtooth roof.
 * Discovery is loud (coral, larger, glowing). Delivery and Govern are quiet outlines.
 * It sits on the dark "Why now" backdrop. Zones stand side by side from tablets up and stack on phones.
 */
export function SoftwareFactory({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState<FactoryZoneKey | 'detailed' | null>(null)
  // Governance can open from inside the detailed view. One modal shows at a time, and closing governance goes back.
  const [backToDetailed, setBackToDetailed] = useState(false)
  const close = () => setOpen(null)
  const closeGovern = () => {
    setOpen(backToDetailed ? 'detailed' : null)
    setBackToDetailed(false)
  }

  return (
    <figure
      aria-label={factory.label}
      data-testid="software-factory"
      className={`text-left font-sans text-white ${className}`.trim()}
    >
      <h3 className="mb-5 text-center font-serif text-[22px] font-semibold leading-none text-white/90 md:mb-6 md:text-[26px]">
        {factory.title}
      </h3>

      {/* Sawtooth roof */}
      <svg aria-hidden="true" viewBox="0 0 1200 52" preserveAspectRatio="none" className="block h-5 w-full text-white/15 md:h-9">
        <path fill="currentColor" d="M0 52V6l200 46V6l200 46V6l200 46V6l200 46V6l200 46V6l200 46z" />
      </svg>

      <div className="rounded-b-panel border border-t-0 border-white/15 bg-white/[0.03] px-3 pb-4 pt-4 sm:px-5 md:px-7 md:pb-6 md:pt-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-stretch md:gap-5">
          {factory.zones.map((zone) => (
            <Zone key={zone.key} zone={zone} onInfo={zone.info ? () => setOpen(zone.key) : undefined} />
          ))}
        </div>

        {/* The loop back: one thin dashed line */}
        <div className="mt-5 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-coral md:mt-10 md:text-[13px]">
          <svg aria-hidden="true" viewBox="0 0 12 14" className="h-3 w-2.5 shrink-0">
            <path fill="currentColor" d="M12 0L0 7l12 7z" />
          </svg>
          <span aria-hidden="true" className="h-0 flex-1 border-t border-dashed border-coral/70" />
          <span data-testid="factory-loop" className="text-center">
            {factory.loop}
          </span>
          <span aria-hidden="true" className="h-0 flex-1 border-t border-dashed border-coral/70" />
          <span aria-hidden="true" className="h-3 w-px shrink-0 bg-coral/70" />
        </div>
      </div>

      <div className="mt-5 flex justify-center md:mt-6">
        <button
          type="button"
          data-testid="factory-detail-trigger"
          aria-haspopup="dialog"
          onClick={() => setOpen('detailed')}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[14px] font-medium text-white/80 transition-colors duration-hover hover:border-white/60 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M12.8 12.8 17.5 17.5M6.5 8.5h4M8.5 6.5v4" />
          </svg>
          {factoryDetailed.trigger}
        </button>
      </div>

      <DiscoveryModal isOpen={open === 'discovery'} onClose={close} />
      <OperateModal isOpen={open === 'govern'} onClose={closeGovern} />
      <PortalDialog isOpen={open === 'detailed'} onClose={close} title={factoryDetailed.title} testId="factory-detailed" size="wide">
        <SoftwareFactoryDetailed
          onOperateInfo={() => {
            setBackToDetailed(true)
            setOpen('govern')
          }}
        />
      </PortalDialog>
    </figure>
  )
}
