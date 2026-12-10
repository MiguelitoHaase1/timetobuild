import { Eyebrow } from '../ui/Eyebrow'
import { OpeningFilm } from '../ui/OpeningFilm'
import { film } from '@/content'
import { useSectionTracking } from '@/hooks'

/** The top of the page: one line that names the problem, and Michael's film already playing. */
export function Opening() {
  const sectionRef = useSectionTracking('opening')

  return (
    <section ref={sectionRef} id="film" className="bg-cream px-4 pb-14 pt-24 sm:px-6 md:pb-16">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow className="mb-3">{film.eyebrow}</Eyebrow>
        <h1 className="font-heading text-[34px] font-semibold leading-[1.08] tracking-tight text-text-primary md:text-5xl">
          {film.heading}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">{film.introduction}</p>
      </div>
      <div className="mt-8 md:mt-10">
        <OpeningFilm />
      </div>
    </section>
  )
}
