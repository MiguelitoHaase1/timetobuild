import { useState, type ReactNode } from 'react'
import { DiscoveryModal } from '@/components/ui/DiscoveryModal'
import { OperateModal } from '@/components/ui/OperateModal'
import { PortalDialog } from '@/components/ui/PortalDialog'
import { SoftwareFactoryDetailed } from '@/components/ui/SoftwareFactoryDetailed'
import { factoryDetailed, softwareFactory as factory } from '@/content'
import type { FactoryIcon, FactoryZone, FactoryZoneKey } from '@/content'

const icons: Record<FactoryIcon, ReactNode> = {
  intake: <path d="M5 22l5-14h20l5 14v10H5zM5 22h9l2 5h8l2-5h9" />,
  spec: <path d="M9 4h16l7 7v25H9zM25 4v7h7M14 23l5 5 8-10" />,
  build: <path d="M4 5h13v11H4zM23 5h13v11H23zM4 24h13v11H4zM23 24h13v11H23zM10.5 16v8M29.5 16v8" />,
  verify: <path d="M20 4l14 5v10c0 9-6 14-14 17C12 33 6 28 6 19V9zM13 20l5 5 9-10" />,
  ship: <path d="M5 13l15-8 15 8v15l-15 8-15-8zM5 13l15 8 15-8M20 21v15" />,
  operate: <path d="M3 21h8l4-11 7 22 5-15 2 4h8" />,
}

function Zone({ zone, onInfo }: { zone: FactoryZone; onInfo?: () => void }) {
  const neglected = zone.key === factory.emphasis

  return (
    // A div, not a <section>: the page counts its <section> elements as the parts of the story.
    <div role="region" aria-label={zone.name} data-testid="factory-zone" data-zone={zone.key} className="flex flex-col">
      <h3 className={`ln-label ${neglected ? '' : 'ln-label--ink'}`}>{zone.name}</h3>
      <ol className="ln-list mt-3">
        {zone.stations.map((station) => (
          <li key={station.number} data-testid="factory-station" className="flex items-center gap-4">
            <span className="font-mono text-[14px]">{station.number}</span>
            <span className="flex-1">{station.name}</span>
            <svg viewBox="0 0 40 40" aria-hidden="true" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
              {icons[station.icon]}
            </svg>
          </li>
        ))}
      </ol>
      {neglected && <p data-testid="factory-callout" className="ln-note border-t border-ink pt-2.5 text-red">{factory.callout}</p>}
      {onInfo && (
        <button type="button" aria-haspopup="dialog" onClick={onInfo} className="ln-link mt-auto min-h-[44px] self-start pt-3 text-left font-mono text-[14px]">
          {zone.info} <span aria-hidden="true">→</span>
        </button>
      )}
    </div>
  )
}

/** The software factory as a drawing in the book: three zones under a saw-tooth roof. The red one is the neglected one. */
export function Factory() {
  const [open, setOpen] = useState<FactoryZoneKey | 'detailed' | null>(null)
  // Governance can open from inside the detailed view. One pop-up shows at a time, and closing governance goes back.
  const [backToDetailed, setBackToDetailed] = useState(false)
  const close = () => setOpen(null)
  const closeGovern = () => {
    setOpen(backToDetailed ? 'detailed' : null)
    setBackToDetailed(false)
  }

  return (
    <div>
      <figure aria-label={factory.label} data-testid="software-factory" className="ln-figure">
        <svg aria-hidden="true" viewBox="0 0 1200 46" preserveAspectRatio="none" className="-mb-[12px] block h-6 w-full md:h-9">
          <path d="M1 46V2l200 42V2l200 42V2l200 42V2l200 42V2l200 42V2l199 42" className="fill-sheet stroke-ink" strokeWidth={1.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="ln-figure__frame ln-figure__frame--tall !border-t-0 !font-serif !text-[20px]">
          <div className="ln-columns grid-cols-[1.05fr_1fr_1fr]">
            {factory.zones.map((zone) => (
              <Zone key={zone.key} zone={zone} onInfo={zone.info ? () => setOpen(zone.key) : undefined} />
            ))}
          </div>
          <div className="mt-7 flex items-center gap-3 font-mono text-[14px]">
            <span aria-hidden="true">←</span>
            <span aria-hidden="true" className="h-0 flex-1 border-t border-dashed border-ink" />
            <span data-testid="factory-loop">{factory.loop}</span>
            <span aria-hidden="true" className="h-0 flex-1 border-t border-dashed border-ink" />
          </div>
        </div>
        <figcaption>
          <span>{factory.title}</span>
        </figcaption>
      </figure>

      <button type="button" data-testid="factory-detail-trigger" aria-haspopup="dialog" onClick={() => setOpen('detailed')} className="ln-mono ln-link mt-2 min-h-[44px] text-left">
        {factoryDetailed.trigger} <span aria-hidden="true">→</span>
      </button>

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
    </div>
  )
}
