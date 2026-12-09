import { usePrefersReducedMotion } from '@/hooks'

const INK = '#1A1A1A'
const CREAM = '#FAF9F6'
const CORAL = '#D97757'
const BLUSH = '#F6DED4'

/** Top of the belt: everything stands on this line. */
const BELT_Y = 250
const BELT_FROM = 128
const BELT_TO = 944

/** Code windows leave the factory here and are gone behind the ring 330 units later (see `conveyor-travel`). */
const WINDOW_START = 70
const WINDOWS = 3
/** Seconds for one loop. Matches the `conveyor-*` rules in index.css. */
const CYCLE = 10
/** Where the windows stand when nothing moves. */
const STILL_WINDOWS = [156, 262]

const ROLLERS = Array.from({ length: 24 }, (_, index) => 150 + index * 34)

const line = { fill: 'none', stroke: INK, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** A small browser window with code in it: what the factory makes. */
function CodeWindow() {
  return (
    <g data-testid="conveyor-window">
      <rect x={0} y={BELT_Y - 44} width={58} height={44} rx={4} fill={CREAM} stroke={INK} strokeWidth={2} />
      <path d={`M0 ${BELT_Y - 33}h58`} {...line} strokeWidth={1.5} />
      <circle cx={7} cy={BELT_Y - 38.5} r={1.4} fill={INK} />
      <circle cx={12.5} cy={BELT_Y - 38.5} r={1.4} fill={INK} />
      {/* The </> glyph, drawn */}
      <path d={`M14 ${BELT_Y - 23}l-5 5 5 5M24 ${BELT_Y - 23}l5 5-5 5M21 ${BELT_Y - 25}l-4 14`} {...line} strokeWidth={1.6} />
      <path d={`M35 ${BELT_Y - 23}h16M35 ${BELT_Y - 17}h12M35 ${BELT_Y - 11}h15`} {...line} strokeWidth={1.5} stroke="#9B9B9B" />
    </g>
  )
}

interface OutcomeConveyorProps {
  /** One sentence for screen readers. */
  label: string
  className?: string
}

/**
 * The hero picture, drawn after the illustration on hej-michael.lovable.app and set in motion.
 *
 * Code windows roll out of the factory along the belt and into the coral ring, where two people
 * talk over a screen: discovery. On the far side the belt carries outcomes. A customer gets a
 * check, an arrow hits the target and the bars grow, on one ten-second loop.
 *
 * All motion lives in index.css behind `prefers-reduced-motion: no-preference`.
 * Without it this is the same scene, complete and still.
 */
export function OutcomeConveyor({ label, className = '' }: OutcomeConveyorProps) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <svg
      role="img"
      aria-label={label}
      data-testid="outcome-conveyor"
      data-motion={reducedMotion ? 'static' : 'moving'}
      viewBox="0 0 960 340"
      className={`mx-auto block h-auto w-full ${className}`.trim()}
    >
      {/* The belt, its legs and its rollers */}
      <path d="M200 268v26M330 268v26M640 268v26M770 268v26M900 268v26" {...line} />
      <rect x={BELT_FROM} y={BELT_Y} width={BELT_TO - BELT_FROM} height={18} rx={9} fill={CREAM} stroke={INK} strokeWidth={2} />
      <path
        d={`M${BELT_FROM + 8} ${BELT_Y}H${BELT_TO - 8}`}
        className="conveyor-belt"
        fill="none"
        stroke={CREAM}
        strokeWidth={2.4}
        strokeDasharray="6 18"
      />
      {ROLLERS.map((x) => (
        <g key={x} className="conveyor-roller">
          <circle cx={x} cy={BELT_Y + 9} r={5} fill={CREAM} stroke={INK} strokeWidth={1.6} />
          <path d={`M${x - 3} ${BELT_Y + 9}h6`} {...line} strokeWidth={1.4} />
        </g>
      ))}

      {/* Code windows on their way to discovery */}
      {reducedMotion
        ? STILL_WINDOWS.map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <CodeWindow />
            </g>
          ))
        : Array.from({ length: WINDOWS }, (_, index) => (
            <g key={index} transform={`translate(${WINDOW_START} 0)`}>
              {/* A negative delay starts each window part-way along, so the belt is full from the first frame. */}
              <g className="conveyor-window" style={{ animationDelay: `${(-index * CYCLE) / WINDOWS}s` }}>
                <CodeWindow />
              </g>
            </g>
          ))}

      {/* The factory. Drawn over the belt's start, so windows come out of its dark doorway. */}
      <g data-testid="conveyor-factory">
        <rect x={98} y={76} width={16} height={40} fill={CREAM} stroke={INK} strokeWidth={2} />
        <path d="M94 76h24" {...line} />
        <path d="M14 132 79 92l65 40z" fill={CREAM} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <rect x={24} y={132} width={110} height={136} fill={CREAM} stroke={INK} strokeWidth={2} />
        <rect x={98} y={196} width={36} height={56} fill={INK} />
        <rect x={36} y={150} width={50} height={40} rx={4} fill={CREAM} stroke={INK} strokeWidth={2} />
        <path d="M36 160h50" {...line} strokeWidth={1.5} />
        <path d="M54 168l-6 6 6 6M68 168l6 6-6 6M64 166l-5 16" {...line} strokeWidth={1.8} />
        <path d="M8 268h140" {...line} />
      </g>

      {/* Outcome 1: a customer, and the check that says it worked */}
      <g data-testid="conveyor-outcome">
        <path d={`M612 ${BELT_Y}q0-28 28-30 28 2 28 30z`} fill={CREAM} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <circle cx={640} cy={198} r={15} fill={CREAM} stroke={INK} strokeWidth={2} />
        <path d="M626 196q2-15 14-15t14 15q-8-7-14-7t-14 7z" fill={INK} />
        <path d="M634 203q6 5 12 0" {...line} strokeWidth={1.6} />
        <g className="conveyor-check">
          <circle cx={666} cy={234} r={13} fill={CORAL} stroke={CREAM} strokeWidth={2.5} />
          <path d="M660 234l4.5 4.5 8-9" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* Outcome 2: the target, and the arrow that hits it */}
      <g data-testid="conveyor-outcome">
        <path d={`M740 ${BELT_Y}l8-12M770 ${BELT_Y}l-8-12`} {...line} />
        <circle cx={755} cy={204} r={38} fill={CREAM} stroke={INK} strokeWidth={2} />
        <circle cx={755} cy={204} r={27} fill={CORAL} stroke={INK} strokeWidth={1.6} />
        <circle cx={755} cy={204} r={16} fill={CREAM} stroke={INK} strokeWidth={1.6} />
        <circle cx={755} cy={204} r={6} fill={CORAL} stroke={INK} strokeWidth={1.6} />
        <g className="conveyor-arrow">
          <path d="M757 202 806 158" {...line} strokeWidth={2.4} />
          <path d="M755 204l4-11 7 8z" fill={INK} />
          <path d="M806 158l-2-12M806 158l12 2M799 164l-2-12M799 164l12 2" {...line} stroke={CORAL} strokeWidth={2.2} />
        </g>
      </g>

      {/* Outcome 3: growth */}
      <g data-testid="conveyor-outcome">
        {[
          { x: 842, height: 34 },
          { x: 870, height: 58 },
          { x: 898, height: 84 },
        ].map((bar, index) => (
          <g key={bar.x}>
            <rect x={bar.x} y={BELT_Y - bar.height} width={20} height={bar.height} fill={CREAM} stroke={INK} strokeWidth={1.6} strokeDasharray="3 4" />
            <rect
              x={bar.x}
              y={BELT_Y - bar.height}
              width={20}
              height={bar.height}
              fill={CORAL}
              stroke={INK}
              strokeWidth={2}
              strokeLinejoin="round"
              className={`conveyor-bar conveyor-bar-${index + 1}`}
            />
          </g>
        ))}
      </g>

      {/* Discovery: the coral ring on its plinth. It is opaque, so the belt runs "through" it. */}
      <g data-testid="conveyor-discovery">
        <rect x={412} y={281} width={136} height={16} fill={CREAM} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <rect x={396} y={297} width={168} height={24} fill={CREAM} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <circle cx={480} cy={165} r={124} fill={CORAL} opacity={0.16} className="conveyor-halo" />
        <circle cx={480} cy={165} r={108} fill="#FBF1EC" stroke={CORAL} strokeWidth={20} />
        <circle cx={480} cy={165} r={118} fill="none" stroke={INK} strokeWidth={1.6} />
        <circle cx={480} cy={165} r={98} fill="none" stroke={INK} strokeWidth={1.6} />

        {/* Two people talk over a screen */}
        <path d="M418 236h124" {...line} strokeWidth={1.6} />
        <rect x={464} y={166} width={34} height={25} rx={3} fill={CREAM} stroke={INK} strokeWidth={1.8} />
        <path d="M464 173h34M470 179h12M470 184h20" {...line} strokeWidth={1.4} />
        {/* Left: ink */}
        <circle cx={442} cy={150} r={9} fill={CREAM} stroke={INK} strokeWidth={2} />
        <rect x={433} y={162} width={18} height={38} rx={7} fill={INK} />
        <path d="M438 200v35M447 200v35M449 170l16 9" {...line} strokeWidth={2.4} />
        {/* Right: coral */}
        <circle cx={520} cy={152} r={9} fill={CREAM} stroke={INK} strokeWidth={2} />
        <path d="M513 146q7-8 15 0" {...line} strokeWidth={2.4} />
        <rect x={511} y={164} width={18} height={36} rx={7} fill={CORAL} stroke={INK} strokeWidth={1.8} />
        <path d="M516 200v35M525 200v35M513 172l-15 8" {...line} strokeWidth={2.4} />
        {/* What they say */}
        <g className="conveyor-bubble">
          <path
            d="M462 92h40a13 13 0 0 1 0 26h-22l-10 11 2-11h-10a13 13 0 0 1 0-26z"
            fill={CREAM}
            stroke={INK}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          {[470, 482, 494].map((x, index) => (
            <circle key={x} cx={x} cy={105} r={3.2} fill={CORAL} className={`conveyor-dot conveyor-dot-${index + 1}`} />
          ))}
        </g>
      </g>

      {/* A hint of ground under the far end */}
      <path d="M596 294h340" stroke={BLUSH} strokeWidth={2} strokeLinecap="round" fill="none" />
    </svg>
  )
}
