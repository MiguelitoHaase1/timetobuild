import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { BloomField } from '../ui/BloomField'
import { SoftwareFactory } from '../ui/SoftwareFactory'
import { ToolLogos } from '../ui/ToolLogos'
import { shift } from '@/content'
import { usePrefersReducedMotion, useSectionTracking } from '@/hooks'

const [delivery, discovery] = shift.statement
// The statement ends on its strongest words, so they are set apart.
const discoveryLead = discovery.slice(0, discovery.length - shift.punch.length).trim()
const deliveryWords = delivery.split(' ')
const discoveryWords = discoveryLead.split(' ')
const punchAt = deliveryWords.length + discoveryWords.length

const EASE = [0.22, 1, 0.36, 1] as const
const STEP = 0.07
const wordMotion = {
  hidden: { opacity: 0, y: '0.35em' },
  shown: (index: number) => ({ opacity: 1, y: 0, transition: { delay: index * STEP, duration: 0.5, ease: EASE } }),
}
const underlineMotion = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { delay: (punchAt + 2) * STEP, duration: 0.7, ease: EASE } },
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
 * then the coral line draws under the last two words. Reduced motion: all of it is simply there.
 */
function ProblemStatement() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <motion.p
      data-testid="shift-statement"
      initial={reduceMotion ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      className="font-serif text-[clamp(2rem,5.6vw,4.25rem)] font-semibold leading-[1.08] tracking-tight"
    >
      <span className="block text-white/50">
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
          data-testid="shift-punch"
          className="relative inline-block whitespace-nowrap text-coral"
          variants={wordMotion}
          custom={punchAt}
        >
          {shift.punch}
          <motion.span
            aria-hidden="true"
            variants={underlineMotion}
            className="absolute inset-x-0 -bottom-[0.06em] h-[0.07em] origin-left rounded-full bg-coral"
          />
        </motion.span>
      </span>
    </motion.p>
  )
}

export function Shift() {
  const sectionRef = useSectionTracking('shift')
  return (
    <section ref={sectionRef} id="why" className="relative scroll-mt-16 overflow-hidden rounded-t-[28px] px-6 py-24 md:rounded-t-[48px] md:py-32">
      {/* Backdrop: the film's "a thousand flowers bloom" dot field on charcoal */}
      <div className="absolute inset-0 z-0 bg-[#141413]">
        <BloomField className="h-full w-full" />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-[420px] w-[820px] max-w-none -translate-x-1/2 rounded-full bg-coral/15 blur-3xl"
        />
      </div>

      <Reveal className="relative z-10 mx-auto max-w-3xl text-center">
        <Eyebrow className="mb-4">{shift.eyebrow}</Eyebrow>
        <SectionHeading level={2} centered className="section-heading mb-6 text-white">
          {shift.heading}
        </SectionHeading>
        <p className="text-lg leading-relaxed text-white/75 md:text-xl">{shift.introduction}</p>
      </Reveal>

      {/* The drawing needs more room than the text. */}
      <Reveal delay={0.1} className="relative z-10 mx-auto mt-12 max-w-7xl md:mt-16">
        <SoftwareFactory />
        <ToolLogos label={shift.toolsLabel} limit={6} tone="dark" className="mt-10 md:mt-12" />
      </Reveal>

      {/* The problem: the climax of the section. */}
      <div className="relative z-10 mx-auto mt-24 max-w-5xl text-center md:mt-36">
        <Reveal>
          <Eyebrow className="mb-5 md:mb-7">{shift.problemEyebrow}</Eyebrow>
        </Reveal>
        <ProblemStatement />

        <Reveal delay={0.2} className="mx-auto mt-10 max-w-2xl md:mt-14">
          <p className="text-lg leading-relaxed text-white/85 md:text-[22px]">{shift.promise}</p>
          <a
            href={shift.promiseLink.href}
            className="group mt-7 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[14px] font-medium text-white/85 transition-colors duration-hover hover:border-coral hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {shift.promiseLink.label}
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
