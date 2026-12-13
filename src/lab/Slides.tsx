import { useEffect, useRef, useState } from 'react'

interface SlidesProps {
  label: string
  slides: readonly { src: string; alt: string }[]
  /** The last slide is a picture of a button. This is what it does. */
  last: { label: string; onClick: () => void }
}

/** A row of slides, one in view. Swipe, use the arrow keys, or tap the buttons under it. */
export function Slides({ label, slides, last }: SlidesProps) {
  const rowRef = useRef<HTMLUListElement>(null)
  const settle = useRef<ReturnType<typeof setTimeout>>()
  const [current, setCurrent] = useState(0)
  useEffect(() => () => clearTimeout(settle.current), [])

  const goTo = (index: number) => {
    const row = rowRef.current
    if (!row) return
    setCurrent(index)
    row.scrollTo({ left: index * row.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  // Read the place once the row is still. During a glide it would report every slide it passes.
  const onScroll = () => {
    clearTimeout(settle.current)
    settle.current = setTimeout(() => {
      const row = rowRef.current
      if (row?.clientWidth) setCurrent(Math.round(row.scrollLeft / row.clientWidth))
    }, 100)
  }

  const arrow = 'flex h-11 w-11 shrink-0 items-center justify-center border-[1.5px] border-ink hover:border-red hover:text-red disabled:pointer-events-none disabled:opacity-30'

  return (
    <section aria-label={label} className="w-full max-w-[480px]">
      <p className="ln-label ln-label--ink mb-3">{label}</p>
      {/* In the tab order, so the arrow keys can move it. */}
      <ul ref={rowRef} tabIndex={0} aria-label="Slides" onScroll={onScroll} className="flex snap-x snap-mandatory overflow-x-auto border-[1.5px] border-ink [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map(({ src, alt }, index) => {
          const picture = <img src={src} alt={alt} width={1080} height={1350} loading="lazy" draggable={false} className="block aspect-[4/5] w-full object-cover" />
          return (
            <li key={src} aria-hidden={index !== current} className="w-full shrink-0 snap-center snap-always">
              {index === slides.length - 1 ? (
                <button type="button" aria-label={last.label} tabIndex={index === current ? 0 : -1} onClick={last.onClick} className="block w-full focus-visible:outline-offset-[-4px]">
                  {picture}
                </button>
              ) : (
                picture
              )}
            </li>
          )
        })}
      </ul>
      <div className="mt-3 flex items-center justify-between gap-1">
        <button type="button" aria-label="Previous slide" disabled={current === 0} onClick={() => goTo(current - 1)} className={arrow}>
          <span aria-hidden="true">←</span>
        </button>
        <div className="flex min-w-0 flex-1 justify-center">
          {slides.map(({ src }, index) => (
            <button key={src} type="button" aria-label={`Go to slide ${index + 1}`} aria-current={index === current || undefined} onClick={() => goTo(index)} className="group flex h-11 max-w-[32px] flex-1 items-center justify-center">
              <span className={`h-2.5 w-2.5 border border-ink group-hover:border-red ${index === current ? 'bg-ink' : ''}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next slide" disabled={current === slides.length - 1} onClick={() => goTo(current + 1)} className={arrow}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <p aria-live="polite" className="sr-only">Slide {current + 1} of {slides.length}</p>
    </section>
  )
}
