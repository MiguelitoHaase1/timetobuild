import { useState } from 'react'
import { SectionHeading } from '../ui/SectionHeading'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { BloomField } from '../ui/BloomField'
import { shift } from '@/content'
import { useSectionTracking } from '@/hooks'

const featuredQuotes = [
  {
    quote: "Forget that it's called Claude Code — think of it as a super-intelligent AI running locally, able to do stuff directly on your computer: organizing files, enhancing images, brainstorming domain names, summarizing calls, creating tickets, and so much more.",
    author: "Lenny Rachitsky",
    role: "Lenny's Newsletter",
    source: "October 2025",
  },
  {
    quote: "We're creating one of the biggest gaps in PM skillsets I've seen: while some PMs are still copying and pasting into ChatGPT, others are orchestrating multiple AI agents that work in parallel, automatically reading files, researching competitors, and building prototypes.",
    author: "Aakash Gupta",
    role: "AI + PM Podcast Host",
    source: "October 2025",
  },
  {
    quote: "Using Claude Code isn't about being technical. It's about being willing to try 3-4 simple commands. That's it. If you can organize files in folders and create text files, you can use Claude Code.",
    author: "Teresa Torres",
    role: "Product Talk",
    source: "November 2025",
  },
]

export function Shift() {
  const sectionRef = useSectionTracking('shift')
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0)
  const nextQuote = () => {
    setCurrentQuoteIndex((prev) => (prev + 1) % featuredQuotes.length)
  }

  const prevQuote = () => {
    setCurrentQuoteIndex((prev) => (prev - 1 + featuredQuotes.length) % featuredQuotes.length)
  }

  const currentQuote = featuredQuotes[currentQuoteIndex]

  return (
    <>
      <section ref={sectionRef} id="why" className="relative scroll-mt-16 overflow-hidden px-6 py-24 md:py-32">
        {/* Backdrop: the film's "a thousand flowers bloom" dot field on charcoal */}
        <div className="absolute inset-0 z-0 bg-[#141413]">
          <BloomField className="h-full w-full" />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-[420px] w-[820px] max-w-none -translate-x-1/2 rounded-full bg-coral/15 blur-3xl"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <Reveal className="text-center">
            <Eyebrow className="mb-4">{shift.eyebrow}</Eyebrow>
            <SectionHeading level={2} centered className="section-heading mb-10 text-white">
              {shift.heading}
            </SectionHeading>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mx-auto mb-12 max-w-3xl space-y-6 text-center">
              {shift.introduction.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'font-serif text-2xl leading-snug text-white md:text-[28px]'
                      : 'text-lg leading-relaxed text-white/85 md:text-xl'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Featured quotes carousel */}
          <Reveal delay={0.15}>
            <figure className="mx-auto max-w-2xl rounded-panel border border-white/15 bg-white/95 p-6 backdrop-blur-sm md:p-8">
              <blockquote className="mb-5 font-serif text-[17px] leading-relaxed text-text-primary md:text-lg">
                "{currentQuote.quote}"
              </blockquote>
              <figcaption className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-text-primary">{currentQuote.author}</span>
                  <span className="text-xs text-text-muted">
                    {currentQuote.role} • {currentQuote.source}
                  </span>
                </div>
                <div className="flex flex-shrink-0 items-center gap-2">
                  <button
                    onClick={prevQuote}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border-light text-coral transition-colors hover:border-coral"
                    aria-label="Previous quote"
                  >
                    ←
                  </button>
                  <span className="text-xs tabular-nums text-text-muted">
                    {currentQuoteIndex + 1}/{featuredQuotes.length}
                  </span>
                  <button
                    onClick={nextQuote}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border-light text-coral transition-colors hover:border-coral"
                    aria-label="Next quote"
                  >
                    →
                  </button>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  )
}
