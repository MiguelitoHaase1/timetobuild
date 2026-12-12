import { BLUE, GREEN, INK, RED, YELLOW } from '@/components/ui/drawingColours'

/** The line drawings on the closed videos: thin ink strokes, filled with the drawings' own colours. */
const ink = { fill: 'none', stroke: INK, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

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
