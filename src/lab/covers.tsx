import { BLUE, GREEN, INK, RED, SHEET, YELLOW } from '@/components/ui/drawingColours'
import { factoryIcons } from '@/components/ui/factoryIcons'
import { softwareFactory } from '@/content'

/** The line drawings on the closed sections: thin ink strokes, filled with the drawings' own colours. */
const ink = { fill: 'none', stroke: INK, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const STATIONS = softwareFactory.zones.flatMap((zone) => zone.stations)
/** Left wall, and the width of one station. */
const WALL = 10
const BAY = 50
const bay = (index: number) => WALL + index * BAY
/** The roof from the left wall to the right one: a tooth per station. */
const ROOF = `M${WALL} 8${STATIONS.map(() => `l${BAY} 18`).join('v-18')}`
/** A person or a test says yes before the work moves on: after Spec, Verify and Ship. */
const GATES = [2, 4, 5]

/** "Inside a software factory": six stations under a saw-tooth roof, three red gates, and the loop back to the start. */
export function FactoryCover({ label }: { label: string }) {
  const zone = { fontFamily: 'var(--ln-mono)', fontSize: 11.5, stroke: 'none', textAnchor: 'middle' } as const
  return (
    <svg role="img" aria-label={label} viewBox="0 0 320 164" {...ink}>
      <path d={`${ROOF}V124H${WALL}z`} fill={SHEET} />
      <path d={`${ROOF}V38H${WALL}z`} fill={BLUE} />

      <rect x={bay(0) + 5} y={45} width={2 * BAY - 10} height={20} fill={SHEET} />
      <text x={bay(1)} y={59} fill={INK} {...zone}>Discovery</text>
      <rect x={bay(2) + 5} y={45} width={3 * BAY - 10} height={20} fill={INK} />
      <text x={bay(3.5)} y={59} fill={SHEET} {...zone}>Delivery</text>

      {STATIONS.map((station, index) => (
        <g key={station.number} transform={`translate(${bay(index) + 10} 80)`}>
          <rect width={30} height={30} fill={YELLOW} />
          <g transform="translate(4 4) scale(.55)" strokeWidth={2.6}>{factoryIcons[station.icon]}</g>
        </g>
      ))}
      {GATES.map((index) => <path key={index} d={`M${bay(index)} 72v52`} stroke={RED} strokeWidth={4} strokeLinecap="butt" />)}

      <path d="M10 138h292" strokeWidth={3} strokeLinecap="butt" />
      <path d="M300 132l10 6-10 6z" fill={INK} />
      <path d="M310 154H22" strokeDasharray="4 4" strokeLinecap="butt" />
      <path d="M20 148l-10 6 10 6z" fill={RED} stroke={RED} />
    </svg>
  )
}

/** Boxes coming out of the factory. [x, y, tilt] */
const PILE = [
  [150, 112, 0], [176, 112, 0], [202, 112, 0], [228, 112, 0], [254, 112, 0],
  [162, 88, -4], [190, 87, 3], [217, 88, -2], [243, 86, 6],
  [178, 63, 5], [206, 62, -7], [232, 61, 9],
  [194, 37, -10],
] as const

/** "How speed becomes a liability": the factory keeps going, and the pile keeps growing. */
export function PileCover() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 150" {...ink}>
      <path d="M20 136h280" />
      <path d="M36 136V78l26 18V78l26 18V78l26 18v40z" fill={BLUE} />
      <path d="M48 110h12M72 110h12M96 110h8" />
      {PILE.map(([x, y, tilt], index) => (
        <g key={index} transform={`translate(${x} ${y}) rotate(${tilt} 11 11)`}>
          <rect width="22" height="22" fill={YELLOW} />
          <path d="M8 0v7h6V0" />
        </g>
      ))}
      <g transform="translate(276 92) rotate(28 11 11)" stroke={RED}>
        <rect width="22" height="22" fill={YELLOW} />
        <path d="M8 0v7h6V0" />
      </g>
    </svg>
  )
}

/** The few that put AI on discovery too, among the hundred he met. */
const FEW = [23, 38, 51, 74, 86]

/** "What I learned from 100 companies": a hundred marks, five of them in green. */
export function HundredCover() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 120" {...ink}>
      {Array.from({ length: 100 }, (_, index) => {
        const few = FEW.includes(index)
        return (
          <circle
            key={index}
            cx={17 + (index % 20) * 15}
            cy={18 + Math.floor(index / 20) * 21}
            r={few ? 6.4 : 4.6}
            fill={few ? GREEN : YELLOW}
          />
        )
      })}
    </svg>
  )
}

/** "What Jabra headsets taught me". */
export function HeadsetCover() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 150" {...ink}>
      <path d="M104 92C100 4 220 4 216 92" />
      <path d="M113 84C112 20 208 20 207 84" />
      <rect x="96" y="78" width="20" height="42" fill={YELLOW} />
      <rect x="116" y="83" width="9" height="32" fill={BLUE} />
      <rect x="204" y="78" width="20" height="42" fill={YELLOW} />
      <rect x="195" y="83" width="9" height="32" fill={BLUE} />
      <path d="M106 120c0 16 14 18 40 18" stroke={RED} />
      <rect x="146" y="133" width="20" height="10" fill={RED} stroke={RED} />
    </svg>
  )
}
