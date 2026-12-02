import { Reveal } from './Reveal'
import { shift } from '@/content'

const { diagram } = shift

const pill = 'rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em]'
const tierTitle = 'font-serif text-lg leading-tight text-white md:text-xl'

/** A small app window with an agent dot on its corner: one customer's tailored software. */
function TailoredApp({ index }: { index: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="stack-float relative" style={{ animationDelay: `${index * -1.3}s` }}>
        <svg viewBox="0 0 48 40" className="h-10 w-12 md:h-12 md:w-14" fill="none">
          <rect x={1} y={1} width={46} height={38} rx={6} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.35)" />
          <path d="M1 11h46" stroke="rgba(255,255,255,0.25)" />
          {/* Each customer's app is laid out a little differently */}
          <rect x={7} y={17} width={[14, 34, 20, 10][index % 4]} height={4} rx={2} fill="#D97757" />
          <rect x={7} y={25} width={[30, 18, 12, 34][index % 4]} height={4} rx={2} fill="rgba(255,255,255,0.3)" />
          <rect x={7} y={33} width={[20, 26, 32, 22][index % 4]} height={2} rx={1} fill="rgba(255,255,255,0.18)" />
        </svg>
        <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-coral">
          <span className="stack-ping absolute inset-0 rounded-full bg-coral" style={{ animationDelay: `${index * 0.6}s` }} />
          <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
        </span>
      </div>
      {/* The line down into the factory it is built on */}
      <span className="stack-flow mt-1.5 block h-7 w-px md:h-9" />
    </div>
  )
}

/**
 * The "why now" story as one picture, read bottom to top:
 * the company's core, the software factory on it today, and customers' agents building on top next.
 * Its labels repeat the section's own words. Screen readers get one sentence instead of the parts.
 */
export function FactoryStack({ className = '' }: { className?: string }) {
  return (
    <figure role="img" aria-label={diagram.label} data-testid="factory-stack" className={`mx-auto max-w-2xl ${className}`.trim()}>
      {/* Next: customers' agents */}
      <Reveal delay={0.45}>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
          <div className="flex items-center gap-3">
            <span className={`${pill} bg-coral text-white`}>{diagram.next}</span>
            <span className={tierTitle}>{diagram.agents}</span>
          </div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-coral">{diagram.tailored}</span>
        </div>
        <div className="mt-4 grid grid-cols-4 px-2 md:px-8">
          {[0, 1, 2, 3].map((index) => (
            <TailoredApp key={index} index={index} />
          ))}
        </div>
      </Reveal>

      {/* Today: the factory */}
      <Reveal delay={0.2}>
        <div className="rounded-t-panel border border-white/15 bg-white/[0.06] px-4 py-5 backdrop-blur-sm md:px-7 md:py-6">
          <div className="flex items-center gap-3">
            <span className={`${pill} bg-white/15 text-white`}>{diagram.today}</span>
            <span className={tierTitle}>{diagram.factory}</span>
          </div>
          <ol className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-2 sm:justify-between md:gap-x-2">
            {diagram.stages.map((stage, index) => (
              <li key={stage} className="flex items-center gap-1.5 md:gap-2">
                {index > 0 && <span className="hidden text-white/30 sm:inline">›</span>}
                <span
                  className="stack-stage rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-[13px] font-medium text-white/85 md:text-sm"
                  style={{ animationDelay: `${index}s` }}
                >
                  {stage}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      {/* What it all stands on */}
      <Reveal>
        <ul className="grid grid-cols-3 overflow-hidden rounded-b-panel border border-t-0 border-coral/40 bg-coral/[0.14]">
          {diagram.core.map((item, index) => (
            <li
              key={item}
              className={`px-2 py-3 text-center text-[13px] font-semibold text-white md:py-4 md:text-[15px] ${
                index > 0 ? 'border-l border-coral/30' : ''
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </figure>
  )
}
