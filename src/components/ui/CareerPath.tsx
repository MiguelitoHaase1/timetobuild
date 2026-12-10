import { CSSProperties } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { career, careerSteps, type CareerStop } from '@/content'

/** Desktop staircase, in px. The first job stands on a low step; each role after it is one riser higher. */
const STAIRS_HEIGHT = 280
const FIRST_STEP = 38
const RISER = 22
const TILE_HEIGHT = 50
const TILE_GAP = 10
const STAGGER = 0.09

const stepHeight = (level: number) => FIRST_STEP + level * RISER

const lastRole = (stop: CareerStop) => stop.roles[stop.roles.length - 1]

const ease = [0.22, 1, 0.36, 1] as const

const riserVariants: Variants = {
  hidden: { scaleY: 0, opacity: 0 },
  show: (level: number) => ({
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.5, delay: level * STAGGER, ease },
  }),
}

const landVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  show: (level: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: 0.25 + level * STAGGER, ease },
  }),
}

/** Reduced motion: the same tree, with nothing to animate. */
const still: Variants = { hidden: {}, show: {} }

function Stop({ stop, previousLevel, reduceMotion }: { stop: CareerStop; previousLevel: number; reduceMotion: boolean }) {
  const top = lastRole(stop)
  const riser = reduceMotion ? still : riserVariants
  const land = reduceMotion ? still : landVariants
  // The logo stands on the step where the job started. A promotion inside the firm comes after it.
  const first = stop.roles[0]
  const tilePosition = {
    '--tile-top': `${STAIRS_HEIGHT - stepHeight(first.level) - TILE_GAP - TILE_HEIGHT}px`,
    '--tile-left': `${50 / stop.roles.length}%`,
    backgroundColor: stop.tile ?? '#FFFFFF',
  } as CSSProperties

  return (
    <li
      className="relative grid grid-cols-[88px_1fr] gap-x-4 pb-8 last:pb-0 lg:block lg:pb-0"
      style={{ flex: `${stop.roles.length} 1 0%` }}
    >
      {/* Mobile: a spine runs down behind the logo tiles. */}
      <span aria-hidden="true" className="absolute bottom-0 left-[44px] top-0 w-px bg-white/10 lg:hidden" />

      <motion.span
        variants={land}
        custom={first.level}
        style={tilePosition}
        className="relative z-10 flex h-[50px] w-[88px] items-center justify-center self-start rounded-lg px-2.5 py-2 shadow-[0_6px_18px_rgba(0,0,0,0.35)] lg:absolute lg:left-[var(--tile-left)] lg:top-[var(--tile-top)] lg:-ml-[44px]"
      >
        <img src={stop.logo} alt={`${stop.name} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
      </motion.span>

      {/* Desktop: the stairs. Decoration only; the roles below carry the meaning. */}
      <div aria-hidden="true" className="hidden items-end lg:flex" style={{ height: STAIRS_HEIGHT }}>
        {stop.roles.map((role, index) => (
          <motion.div
            key={role.title}
            variants={riser}
            custom={role.level}
            className="relative flex-1 origin-bottom border-t-2 border-coral bg-gradient-to-b from-coral/30 via-coral/10 to-transparent"
            style={{ height: stepHeight(role.level) }}
          >
            {/* A riser only where the climb goes up; a sideways move stays flat. */}
            {role.level > (index === 0 ? previousLevel : stop.roles[index - 1].level) && (
              <span className="absolute left-0 top-0 w-0.5 bg-coral" style={{ height: RISER }} />
            )}
            {/* A promotion is called out on the step it led to, after the logo where the job started. */}
            {role.promoted && (
              <span className="absolute inset-x-0 bottom-full mb-2.5 text-center text-[10px] font-semibold uppercase leading-tight tracking-[0.1em] text-coral">
                ↗ {role.promoted}
              </span>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div variants={land} custom={top.level} className="min-w-0 lg:px-1.5 lg:pt-4 lg:text-center">
        <h4 className="font-sans text-[16px] font-semibold leading-snug text-white lg:text-[13px]">{stop.name}</h4>
        <ol className="mt-1.5 space-y-3 lg:mt-2 lg:flex lg:gap-3 lg:space-y-0">
          {stop.roles.map((role) => (
            <li key={role.title} className="lg:flex-1">
              {role.promoted && (
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-coral lg:sr-only">
                  ↑ {role.promoted}
                </p>
              )}
              <p className="text-[14px] leading-snug text-white/80 lg:text-[12px]">{role.title}</p>
              <p className="mt-0.5 text-[12px] tabular-nums leading-snug text-white/50 lg:text-[11px]">{role.years}</p>
              <span className="sr-only">
                Step {role.level + 1} of {careerSteps}.
              </span>
              {/* Mobile: the same climb as a meter, one more pip for each step up. */}
              <span aria-hidden="true" className="mt-2 flex max-w-[220px] gap-1 lg:hidden">
                {Array.from({ length: careerSteps }, (_, pip) => (
                  <span key={pip} className={`h-1.5 flex-1 rounded-full ${pip <= role.level ? 'bg-coral' : 'bg-white/10'}`} />
                ))}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-2.5 text-[13px] leading-relaxed text-white/50 lg:hidden">{stop.note}</p>
      </motion.div>
    </li>
  )
}

/**
 * The career as a climb: one logo per employer, one step per role, oldest first.
 * From `lg` it is a staircase read left to right. Below that it is a timeline with a seniority meter per role.
 */
export function CareerPath() {
  const reduceMotion = useReducedMotion() ?? false

  return (
    <div className="relative">
      <p
        aria-hidden="true"
        className="absolute -left-6 hidden origin-top-left -rotate-90 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 lg:block"
        style={{ top: STAIRS_HEIGHT }}
      >
        {career.axis} →
      </p>
      <motion.ol
        aria-label={career.heading}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="lg:flex"
      >
        {career.stops.map((stop, index) => (
          <Stop
            key={stop.name}
            stop={stop}
            previousLevel={index === 0 ? -1 : lastRole(career.stops[index - 1]).level}
            reduceMotion={reduceMotion}
          />
        ))}
      </motion.ol>
      {/* The floor the stairs stand on. */}
      <span aria-hidden="true" className="absolute inset-x-0 hidden h-px bg-white/15 lg:block" style={{ top: STAIRS_HEIGHT }} />
    </div>
  )
}
