import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks'

const NAVY = '#13213A'
const RUST = '#C4532F'
const PAPER = '#FFFFFF'

const line = { fill: 'none', stroke: PAPER, strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** When a part joins in, counted from the moment the drawing scrolls into view. */
const after = (seconds: number) => ({ '--gain-delay': `${seconds}s` }) as React.CSSProperties

/** The factory, with its saw-tooth roof: the same one as in the deliverable drawings. `x` and `y` are its bottom-left corner. */
function Factory({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g data-part="factory" transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0v-30l12 9v-9l12 9v-9l12 9v21z" fill={PAPER} stroke={NAVY} strokeWidth={2.5 / size} strokeLinejoin="round" />
      <path d="M8 -8h5M19 -8h5" fill="none" stroke={NAVY} strokeWidth={2.5 / size} strokeLinecap="round" />
    </g>
  )
}

const CORE = { x: 180, y: 130 }
const MOAT = 90
/** Where the competitors come from, in degrees clockwise from twelve o'clock. */
const COMPETITORS = [35, 90, 145, 215, 270, 325]

/** Outcome 1. Fast competitors come at the core from every side. They stop at the moat. */
function DefendArt() {
  return (
    <>
      <circle cx={CORE.x} cy={CORE.y} r={MOAT} fill={PAPER} opacity={0.06} />
      {/* The moat pushing back: a ring that swells and fades. */}
      <circle className="gain-halo" cx={CORE.x} cy={CORE.y} r={MOAT} fill="none" stroke={RUST} strokeWidth={5} opacity={0.5} />
      <circle className="gain-fade" data-part="moat" cx={CORE.x} cy={CORE.y} r={MOAT} {...line} />

      {COMPETITORS.map((angle, index) => (
        <g key={angle} data-part="competitor" transform={`rotate(${angle} ${CORE.x} ${CORE.y})`}>
          {/* Drawn at twelve o'clock, pointing in. It rests against the moat, so the still picture is complete. */}
          <g className="gain-strike" style={{ animationDelay: `${0.5 + index * 0.55}s` }}>
            <path d={`M${CORE.x} ${CORE.y - MOAT - 8}l-8 -15h16z`} fill={PAPER} />
            <path d={`M${CORE.x} ${CORE.y - MOAT - 29}v-12M${CORE.x - 7} ${CORE.y - MOAT - 29}v-7M${CORE.x + 7} ${CORE.y - MOAT - 29}v-7`} {...line} strokeWidth={2} opacity={0.55} />
          </g>
        </g>
      ))}

      {/* Scaled about the centre on its own group: the pop-in owns the inner group's transform. */}
      <g transform={`translate(${CORE.x} ${CORE.y}) scale(1.2) translate(${-CORE.x} ${-CORE.y})`}>
        <g className="gain-pop">
          <path data-part="shield" d={`M${CORE.x} ${CORE.y - 54}l42 14v33c0 30-20 49-42 59c-22-10-42-29-42-59v-33z`} fill={RUST} stroke={PAPER} strokeWidth={3} strokeLinejoin="round" />
          <Factory x={CORE.x - 23.4} y={CORE.y + 18} size={1.3} />
        </g>
      </g>
    </>
  )
}

const GROUND = 226
const FACTORY_SIZE = 1.7
/** The core is as tall as the factory: it is the factory's own revenue. */
const CORE_HEIGHT = 30 * FACTORY_SIZE
const BAR_WIDTH = 44
const GAP = 4
const YEARS = [
  { x: 104, added: 22 },
  { x: 166, added: 52 },
  { x: 228, added: 88 },
  { x: 290, added: 128 },
]
const TREND = YEARS.map((year) => ({ x: year.x + BAR_WIDTH / 2, y: GROUND - CORE_HEIGHT - GAP - year.added - 16 }))
const TREND_END = { x: 336, y: 15 }

/** Outcome 2. The core holds level. The services line sits on top of it and grows, year after year. */
function RevenueArt() {
  return (
    <>
      <path d={`M10 ${GROUND}H350`} {...line} />
      <Factory x={22} y={GROUND} size={FACTORY_SIZE} />

      {YEARS.map((year, index) => (
        <g key={year.x}>
          <rect data-part="core-revenue" x={year.x} y={GROUND - CORE_HEIGHT} width={BAR_WIDTH} height={CORE_HEIGHT} fill={PAPER} fillOpacity={0.2} stroke={PAPER} strokeWidth={2.5} strokeLinejoin="round" />
          <rect
            className="gain-grow"
            style={after(0.2 + index * 0.16)}
            data-part="new-revenue"
            x={year.x}
            y={GROUND - CORE_HEIGHT - GAP - year.added}
            width={BAR_WIDTH}
            height={year.added}
            rx={3}
            fill={PAPER}
          />
        </g>
      ))}

      <g className="gain-fade" style={after(1)} data-part="trend">
        <path d={`M${TREND.map((point) => `${point.x} ${point.y}`).join('L')}L${TREND_END.x} ${TREND_END.y}`} {...line} stroke={NAVY} strokeWidth={4} />
        {TREND.map((point) => (
          <circle key={point.x} cx={point.x} cy={point.y} r={5} fill={PAPER} stroke={NAVY} strokeWidth={3} />
        ))}
        <g transform={`translate(${TREND_END.x} ${TREND_END.y}) rotate(-33)`}>
          <path className="gain-nudge" d="M-8 -9 8 0l-16 9z" fill={NAVY} stroke={NAVY} strokeWidth={2} strokeLinejoin="round" />
        </g>
      </g>
    </>
  )
}

const scenes = { defend: DefendArt, revenue: RevenueArt }

export type OutcomeArtName = keyof typeof scenes

/**
 * One big drawing per business outcome, in the hand of the deliverable drawings but drawn in white
 * for a navy or rust panel.
 *
 * It plays once when it scrolls into view (`data-play`). All motion lives in index.css behind
 * `prefers-reduced-motion: no-preference`; without it the drawing is the same scene, complete and still.
 */
export function OutcomeArt({ name, className = '' }: { name: OutcomeArtName; className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const reducedMotion = usePrefersReducedMotion()
  const Scene = scenes[name]

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      data-testid="outcome-art"
      data-art={name}
      data-motion={reducedMotion ? 'static' : 'moving'}
      data-play={reducedMotion || inView ? 'in' : 'waiting'}
      viewBox="0 0 360 260"
      className={`block h-auto w-full ${className}`.trim()}
    >
      <Scene />
    </svg>
  )
}
