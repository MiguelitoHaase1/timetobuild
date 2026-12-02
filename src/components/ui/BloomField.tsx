import { CSSProperties } from 'react'

/** Small deterministic generator, so the field looks the same on every render and in every test. */
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
}

const WIDTH = 1200
const HEIGHT = 700

const dots = (() => {
  const random = seeded(7)
  return Array.from({ length: 220 }, (_, index) => {
    const x = random() * WIDTH
    const y = random() * HEIGHT
    // Thin the field out behind the text in the middle, so the words stay easy to read.
    const fromCentre = Math.hypot((x - WIDTH / 2) / (WIDTH / 2), (y - HEIGHT / 2) / (HEIGHT / 2))
    return {
      key: index,
      x,
      y,
      r: 1.6 + random() * 2.6,
      coral: random() < 0.3,
      opacity: Math.min(0.9, 0.04 + fromCentre * fromCentre * 0.7),
    }
  })
})()

/**
 * "A thousand flowers bloom": the dot field from Michael's film, as a quiet backdrop.
 * Each dot is something somebody built. Coral ones are the ones that spread.
 */
export function BloomField({ className = '' }: { className?: string }) {
  return (
    <svg
      data-testid="bloom-field"
      aria-hidden="true"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      {dots.map((dot) => (
        <circle
          key={dot.key}
          cx={dot.x.toFixed(1)}
          cy={dot.y.toFixed(1)}
          r={dot.r.toFixed(1)}
          fill={dot.coral ? '#D97757' : '#FAF9F6'}
          opacity={(dot.coral ? dot.opacity : dot.opacity * 0.55).toFixed(2)}
          {...(dot.coral && {
            // The coral ones breathe, each on its own beat. CSS switches this off for reduced motion.
            className: 'bloom-twinkle',
            style: { '--bloom-opacity': dot.opacity.toFixed(2), animationDelay: `${(-(dot.key % 12) * 0.5).toFixed(1)}s` } as CSSProperties,
          })}
        />
      ))}
    </svg>
  )
}
