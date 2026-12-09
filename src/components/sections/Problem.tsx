import { motion } from 'framer-motion'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { problem } from '@/content'
import { usePrefersReducedMotion, useSectionTracking } from '@/hooks'

const [delivery, discovery] = problem.statement
// The statement ends on its strongest words, so they are set apart.
const discoveryLead = discovery.slice(0, discovery.length - problem.punch.length).trim()
const deliveryWords = delivery.split(' ')
const discoveryWords = discoveryLead.split(' ')
const punchAt = deliveryWords.length + discoveryWords.length

const EASE = [0.22, 1, 0.36, 1] as const
const STEP = 0.07
const wordMotion = {
  hidden: { opacity: 0, y: '0.35em' },
  shown: (index: number) => ({ opacity: 1, y: 0, transition: { delay: index * STEP, duration: 0.5, ease: EASE } }),
}
// The mark lands last, a beat after the sentence, and a little too big before it settles.
const markMotion = {
  hidden: { opacity: 0, scale: 0.8, rotate: 0 },
  shown: {
    opacity: 1,
    scale: [0.8, 1.06, 1],
    rotate: -1.5,
    transition: { delay: (punchAt + 2) * STEP, duration: 0.6, ease: EASE },
  },
}

/** One word that rises into place. The space after it stays outside, so lines wrap as plain text does. */
function Word({ children, index }: { children: string; index: number }) {
  return (
    <>
      <motion.span className="inline-block" variants={wordMotion} custom={index}>
        {children}
      </motion.span>{' '}
    </>
  )
}

/**
 * The problem, set very large. It arrives word by word as it scrolls into view,
 * then the last two words land as a cream highlighter mark. Reduced motion: all of it is simply there.
 */
function ProblemStatement() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <motion.p
      data-testid="problem-statement"
      initial={reduceMotion ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      className="font-serif text-[clamp(2rem,5.6vw,4.25rem)] font-semibold leading-[1.1] tracking-tight"
    >
      <span className="block text-cream/70">
        {deliveryWords.map((word, index) => (
          <Word key={index} index={index}>
            {word}
          </Word>
        ))}
      </span>
      <span className="mt-2 block text-white md:mt-3">
        {discoveryWords.map((word, index) => (
          <Word key={index} index={deliveryWords.length + index}>
            {word}
          </Word>
        ))}
        <motion.span
          data-testid="problem-punch"
          variants={markMotion}
          className="inline-block whitespace-nowrap rounded-[0.14em] bg-cream px-[0.2em] pb-[0.06em] text-ember"
        >
          {problem.punch}
        </motion.span>
      </span>
    </motion.p>
  )
}

/**
 * The problem gets a section and a colour of its own: ember, coral turned up to a warning.
 * It slides over the charcoal of "Why now" and gives way to the cream of the answer.
 */
export function Problem() {
  const sectionRef = useSectionTracking('problem')

  return (
    <section
      ref={sectionRef}
      id="problem"
      data-testid="problem-section"
      className="sheet scroll-mt-16 overflow-hidden bg-ember px-6 pb-36 pt-24 text-cream md:pb-52 md:pt-36"
    >
      {/* Darker towards the edges, so the words sit in the hottest part. It only ever adds contrast. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#9C3A20_100%)]"
      />

      <div className="relative mx-auto max-w-5xl text-center">
        <Reveal>
          <Eyebrow tone="cream" className="mb-5 md:mb-7">
            {problem.eyebrow}
          </Eyebrow>
        </Reveal>
        <ProblemStatement />

        <Reveal delay={0.2} className="mx-auto mt-10 max-w-2xl md:mt-14">
          <p className="text-lg leading-relaxed text-cream md:text-[22px]">{problem.promise}</p>
          <a
            href={problem.promiseLink.href}
            className="group mt-7 inline-flex items-center gap-2 rounded-full border border-cream/60 px-5 py-2.5 text-[14px] font-medium text-cream transition-colors duration-hover hover:border-cream hover:bg-cream hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ember"
          >
            {problem.promiseLink.label}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
