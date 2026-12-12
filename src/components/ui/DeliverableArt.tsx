import { usePrefersReducedMotion } from '@/hooks'
import { BLUE, INK, RED as CORAL, SHEET as CREAM, YELLOW } from './drawingColours'

const BLUSH = CREAM
const TRACK = INK

const line = { fill: 'none', stroke: INK, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** A point on a circle. Degrees run clockwise from twelve o'clock. */
function polar(cx: number, cy: number, radius: number, degrees: number) {
  const angle = (degrees * Math.PI) / 180
  return { x: cx + radius * Math.sin(angle), y: cy - radius * Math.cos(angle) }
}

const at = ({ x, y }: { x: number; y: number }) => `${x.toFixed(1)} ${y.toFixed(1)}`

/** A clockwise arc between two angles. */
function arc(cx: number, cy: number, radius: number, from: number, to: number) {
  return `M${at(polar(cx, cy, radius, from))}A${radius} ${radius} 0 0 1 ${at(polar(cx, cy, radius, to))}`
}

/** One person, as a round badge. Coral people are the forward-deployed ones, who sit with customers. */
function Person({ x, y, coral = false }: { x: number; y: number; coral?: boolean }) {
  const mark = coral ? '#fff' : INK
  return (
    <g data-part="role" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <circle r={11} fill={coral ? CORAL : YELLOW} stroke={INK} strokeWidth={1.5} />
      <circle cy={-3} r={2.8} fill={mark} />
      <path d="M-5 6q0-5.5 5-5.5t5 5.5" fill="none" stroke={mark} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  )
}

/** The factory, with its saw-tooth roof. `x` and `y` are its bottom-left corner. */
function Factory({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g data-part="factory" transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0v-30l12 9v-9l12 9v-9l12 9v21z" fill={BLUE} stroke={INK} strokeWidth={2 / size} strokeLinejoin="round" />
      <path d="M8 -8h5M19 -8h5" fill="none" stroke={INK} strokeWidth={2 / size} strokeLinecap="round" />
    </g>
  )
}

const LOOP = { x: 160, y: 102 }
const RITUAL_GROUPS = [
  { at: 0, fill: CORAL },
  { at: 120, fill: YELLOW },
  { at: 240, fill: BLUE },
]

/** Deliverable 1. Nine rituals in three groups turn around the customer: discovery never stops. */
function DiscoveryArt() {
  return (
    <>
      <circle cx={LOOP.x} cy={LOOP.y} r={74} fill="none" stroke={TRACK} strokeWidth={1.5} strokeDasharray="2 7" strokeLinecap="round" />
      <g className="deliver-ring">
        {/* Unseen, but it keeps the group's centre on the customer while it turns. */}
        <circle cx={LOOP.x} cy={LOOP.y} r={82} fill="none" />
        {RITUAL_GROUPS.map((group) => (
          <g key={group.at} data-part="ritual-group">
            <path d={arc(LOOP.x, LOOP.y, 74, group.at - 21, group.at + 21)} {...line} />
            {[-21, 0, 21].map((offset) => {
              const dot = polar(LOOP.x, LOOP.y, 74, group.at + offset)
              return <circle key={offset} data-part="ritual" cx={dot.x.toFixed(1)} cy={dot.y.toFixed(1)} r={7} fill={group.fill} stroke={INK} strokeWidth={1.5} />
            })}
          </g>
        ))}
      </g>

      {/* The loop itself: two arrows chasing each other. */}
      <g className="deliver-loop">
        <circle cx={LOOP.x} cy={LOOP.y} r={50} fill="none" />
        {[25, 205].map((from) => {
          const tip = polar(LOOP.x, LOOP.y, 46, from + 125)
          return (
            <g key={from}>
              <path d={arc(LOOP.x, LOOP.y, 46, from, from + 120)} {...line} stroke={CORAL} strokeWidth={2.4} />
              <path d="M-6 -5.5 4 0l-10 5.5z" fill={CORAL} transform={`translate(${at(tip)}) rotate(${from + 125})`} />
            </g>
          )
        })}
      </g>

      <g data-part="customer">
        <circle cx={LOOP.x} cy={LOOP.y} r={27} fill={BLUSH} />
        <circle cx={LOOP.x} cy={LOOP.y - 7} r={8} fill={CREAM} stroke={INK} strokeWidth={1.5} />
        <path d={`M${LOOP.x - 14} ${LOOP.y + 17}q0-13 14-13t14 13z`} fill={YELLOW} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
      </g>
    </>
  )
}

const HUB = { x: 160, y: 102 }
const TEAM_RINGS = [
  { id: 'factory', radius: 46, angles: [0, 120, 240], coral: false },
  { id: 'customers', radius: 80, angles: [72, 288], coral: true },
] as const

/** Deliverable 2. Five roles in two rings around the factory. Everyone has an agent circling them. */
function TeamArt() {
  let person = 0
  return (
    <>
      <circle cx={HUB.x} cy={HUB.y} r={80} fill="none" stroke={TRACK} strokeWidth={1.5} strokeDasharray="2 7" strokeLinecap="round" />
      <circle cx={HUB.x} cy={HUB.y} r={46} fill="none" stroke={TRACK} strokeWidth={1.5} />
      <circle className="deliver-breathe" cx={HUB.x} cy={HUB.y} r={25} fill={BLUSH} />
      <Factory x={HUB.x - 14.4} y={HUB.y + 11} size={0.8} />
      {TEAM_RINGS.map((ring) => (
        <g key={ring.id} data-ring={ring.id}>
          {ring.angles.map((angle) => {
            const spot = polar(HUB.x, HUB.y, ring.radius, angle)
            const agent = polar(spot.x, spot.y, 17, 45)
            const delay = -1.3 * person++
            return (
              <g key={angle}>
                <Person x={spot.x} y={spot.y} coral={ring.coral} />
                <g className="deliver-agent" style={{ animationDelay: `${delay}s` }}>
                  <circle cx={spot.x.toFixed(1)} cy={spot.y.toFixed(1)} r={21} fill="none" />
                  <circle data-part="agent" cx={agent.x.toFixed(1)} cy={agent.y.toFixed(1)} r={4} fill={ring.coral ? INK : CORAL} stroke={CREAM} strokeWidth={1.5} />
                </g>
              </g>
            )
          })}
        </g>
      ))}
    </>
  )
}

const DESK = { x: 190, y: 114 }
const CUSTOMERS = [
  { shape: 'circle', y: 54 },
  { shape: 'square', y: 114 },
  { shape: 'diamond', y: 174 },
] as const
const CUSTOMER_X = 274

function Shape({ shape, size, ...paint }: { shape: (typeof CUSTOMERS)[number]['shape']; size: number } & React.SVGAttributes<SVGElement>) {
  if (shape === 'circle') return <circle r={size} {...paint} />
  if (shape === 'square') return <rect x={-size * 0.9} y={-size * 0.9} width={size * 1.8} height={size * 1.8} rx={size * 0.25} {...paint} />
  return <path d={`M0 ${-size * 1.15}L${size * 1.15} 0 0 ${size * 1.15} ${-size * 1.15} 0z`} strokeLinejoin="round" {...paint} />
}

/** Deliverable 3. The factory makes the same thing for everyone. Two roles tailor it, so each customer gets their own shape. */
function ServiceArt() {
  return (
    <>
      <path d="M12 136h76" {...line} />
      <Factory x={20} y={136} size={1.5} />
      <path d={`M74 ${DESK.y}H134`} {...line} />
      <rect className="deliver-feed" x={96} y={DESK.y - 5} width={10} height={10} rx={2} fill={YELLOW} stroke={INK} strokeWidth={1.6} />

      {CUSTOMERS.map((customer) => (
        <path key={customer.shape} d={`M${DESK.x} ${DESK.y}L${CUSTOMER_X - 20} ${customer.y}`} {...line} />
      ))}

      <rect x={130} y={DESK.y - 18} width={64} height={36} rx={18} fill={BLUSH} stroke={INK} strokeWidth={1.5} />
      <Person x={148} y={DESK.y} coral />
      <Person x={176} y={DESK.y} coral />

      {CUSTOMERS.map((customer, index) => (
        <g key={customer.shape} data-part="customer" data-shape={customer.shape} transform={`translate(${CUSTOMER_X} ${customer.y})`}>
          <Shape shape={customer.shape} size={17} fill={YELLOW} stroke={INK} strokeWidth={1.5} />
          {/* The tailored piece. It rests in place, so the still picture is complete. */}
          <g
            className="deliver-ship"
            style={{ animationDelay: `${index * 1.6}s`, '--dx': `${DESK.x + 8 - CUSTOMER_X}px`, '--dy': `${DESK.y - customer.y}px` } as React.CSSProperties}
          >
            <Shape shape={customer.shape} size={8} fill={CORAL} />
          </g>
        </g>
      ))}
    </>
  )
}

const scenes = { discovery: DiscoveryArt, team: TeamArt, service: ServiceArt }

export type DeliverableArtName = keyof typeof scenes

/**
 * A small line drawing for each deliverable, in the hand of the hero conveyor.
 *
 * All motion lives in index.css behind `prefers-reduced-motion: no-preference`.
 * Without it each drawing is the same scene, complete and still.
 */
export function DeliverableArt({ name, className = '' }: { name: DeliverableArtName; className?: string }) {
  const reducedMotion = usePrefersReducedMotion()
  const Scene = scenes[name]

  return (
    <svg
      aria-hidden="true"
      data-testid="deliverable-art"
      data-art={name}
      data-motion={reducedMotion ? 'static' : 'moving'}
      viewBox="0 0 320 204"
      className={`block h-auto w-full ${className}`.trim()}
    >
      <Scene />
    </svg>
  )
}
