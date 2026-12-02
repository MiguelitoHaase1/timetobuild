import { usePrefersReducedMotion } from '@/hooks'

const WIDTH = 560
const MID = WIDTH / 2
const ITEMS = 7
/** Seconds for one item to cross the line. Matches `.outcome-item` in index.css. */
const DURATION = 16

interface OutcomeLineProps {
  from: string
  to: string
  className?: string
}

function Square() {
  return <rect x={-6} y={14} width={12} height={12} rx={2} fill="#FAF9F6" stroke="#9B9B9B" strokeWidth={1.5} />
}

function Dot() {
  return <circle cx={0} cy={20} r={6} fill="#D97757" />
}

/**
 * The headline as a picture: grey squares (features) go into the factory,
 * coral dots (outcomes) come out. Decorative, so hidden from screen readers.
 * Reduced motion: the same picture, standing still.
 */
export function OutcomeLine({ from, to, className = '' }: OutcomeLineProps) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div aria-hidden="true" data-testid="outcome-line" className={`mx-auto w-full max-w-md md:max-w-xl ${className}`.trim()}>
      <svg
        viewBox={`0 0 ${WIDTH} 40`}
        data-motion={reducedMotion ? 'static' : 'moving'}
        className="block w-full [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
      >
        <line x1={0} y1={20} x2={WIDTH} y2={20} stroke="#D1D0CC" strokeWidth={1} strokeDasharray="2 6" />

        {reducedMotion
          ? [70, 135, 200].map((x) => (
              <g key={x}>
                <g transform={`translate(${x} 0)`}>
                  <Square />
                </g>
                <g transform={`translate(${WIDTH - x} 0)`}>
                  <Dot />
                </g>
              </g>
            ))
          : Array.from({ length: ITEMS }, (_, index) => {
              // A negative delay starts each item part-way along, so the line is full from the first frame.
              const animationDelay = `${(-index * DURATION) / ITEMS}s`
              return (
                <g key={index} className="outcome-item" style={{ animationDelay }}>
                  <g className="outcome-square" style={{ animationDelay }}>
                    <Square />
                  </g>
                  <g className="outcome-dot" style={{ animationDelay }}>
                    <Dot />
                  </g>
                </g>
              )
            })}

        {/* The factory: squares turn into dots behind it */}
        <circle cx={MID} cy={20} r={17} fill="#D97757" opacity={0.14} className="outcome-halo" />
        <circle cx={MID} cy={20} r={13} fill="#FAF9F6" stroke="#D97757" strokeWidth={2} />
        <circle cx={MID} cy={20} r={3.5} fill="#D97757" />
      </svg>
      <div className="mt-1 flex justify-between px-[12%] text-[11px] font-semibold uppercase tracking-[0.16em]">
        <span className="text-text-muted">{from}</span>
        <span className="text-coral">{to}</span>
      </div>
    </div>
  )
}
