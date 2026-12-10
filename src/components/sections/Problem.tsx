import { useEffect, useId, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { SlideDeck } from '../ui/SlideDeck'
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
 * The eight slides, closed: a small box showing slide 1 fanned over two more.
 * Tap it and the same box grows in place to hold the slides. Tap the top again, or press Escape, to shrink it.
 * Reduced motion: it simply opens and closes.
 */
function SlidesBox() {
  const { slides } = problem
  const reduceMotion = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const deckId = useId()

  // Once open, bring the whole box into view and put focus on the slides, so arrow keys work at once.
  useEffect(() => {
    if (!open) return
    boxRef.current?.scrollIntoView?.({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
    trackRef.current?.focus({ preventScroll: true })
  }, [open, reduceMotion])

  const close = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  const layout = reduceMotion ? undefined : { layout: true, transition: { duration: 0.45, ease: EASE } }

  return (
    <motion.div
      ref={boxRef}
      data-testid="problem-slides"
      {...layout}
      style={{ borderRadius: 12 }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') close()
      }}
      className={`mt-9 border bg-white/[0.06] text-left md:mt-11 ${
        open ? 'mx-auto block w-full max-w-[440px] border-cream/60 p-3 sm:p-4' : 'inline-block border-cream/40 hover:border-cream hover:bg-white/[0.12]'
      } transition-colors duration-hover`}
    >
      <motion.button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={deckId}
        onClick={() => (open ? close() : setOpen(true))}
        layout={reduceMotion ? undefined : 'position'}
        className={`group flex w-full items-center gap-4 rounded-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ember ${
          open ? 'px-1 pb-3' : 'py-3 pl-3 pr-5'
        }`}
      >
        {!open && (
          <span aria-hidden="true" className="relative h-[75px] w-[60px] shrink-0">
            <span className="absolute inset-0 rotate-[9deg] rounded-md border border-cream/25 bg-[#111] transition-transform duration-300 group-hover:rotate-[14deg] motion-reduce:transition-none" />
            <span className="absolute inset-0 rotate-[4deg] rounded-md border border-cream/25 bg-[#111] transition-transform duration-300 group-hover:rotate-[7deg] motion-reduce:transition-none" />
            <img
              src={slides.items[0].src}
              alt=""
              width={60}
              height={75}
              className="absolute inset-0 h-full w-full -rotate-[3deg] rounded-md object-cover shadow-[0_6px_16px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:-rotate-[5deg] group-hover:scale-105 motion-reduce:transition-none"
            />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold leading-tight text-cream md:text-[16px]">{slides.open}</span>
          <span className="mt-1 block text-[13px] leading-snug text-cream/70">{open ? slides.close : slides.hint}</span>
        </span>
        {/* An arrow that turns into a cross when the box is open. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 text-cream transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 12h16M14 6l6 6-6 6'} />
        </svg>
      </motion.button>

      <div id={deckId}>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.15, ease: EASE }}
          >
            <SlideDeck slides={slides.items} tone="dark" trackRef={trackRef} />
          </motion.div>
        )}
      </div>
    </motion.div>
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
          <SlidesBox />
        </Reveal>
      </div>
    </section>
  )
}
