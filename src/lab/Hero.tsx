import { OutcomeConveyor } from '@/components/ui/OutcomeConveyor'
import { hero, heroVideo } from '@/content'
import { useSectionTracking } from '@/hooks'
import { Podcast } from './Podcast'
import { VideoFigure } from './VideoFigure'

/** The claim of the whole page, with the video up front. It ends with the podcast, for readers who can't look at a screen. */
export function Hero() {
  const sectionRef = useSectionTracking('hero')
  const lead = hero.heading.slice(0, hero.heading.length - hero.headingAccent.length)

  return (
    <section ref={sectionRef} id="hero" className="ln-section gap-[26px]">
      <h1 className="ln-h1">{lead}<span className="ln-marker">{hero.headingAccent}</span></h1>

      {/* On a phone the video comes right after the first line. On a wide screen it stands beside it and the quote. */}
      <div className="grid gap-6 min-[900px]:grid-cols-[2fr_3fr] min-[900px]:grid-rows-[auto_1fr] min-[900px]:gap-x-14">
        <p className="ln-lead">{hero.paragraphs.join(' ')}</p>
        {heroVideo && (
          <div className="min-w-0 min-[900px]:row-span-2">
            <VideoFigure video={heroVideo} testId="hero-video" cover={<OutcomeConveyor label={hero.illustrationLabel} />} />
          </div>
        )}

        {/* Set as a quote, and pinned on someone who never shipped code. His portrait makes the joke plain. */}
        <figure data-testid="hero-quote" className="flex items-start gap-5 border-t border-ink pt-6 max-[899px]:mt-6 min-[900px]:self-end">
          <img
            src={hero.punchlinePortrait.src}
            alt={hero.punchlinePortrait.alt}
            width={80}
            height={80}
            loading="lazy"
            className="h-20 w-20 shrink-0 border border-ink object-cover"
          />
          <div>
            <blockquote className="ln-note">“{hero.punchline}”</blockquote>
            <p className="ln-small mt-3">— {hero.punchlineBy}</p>
          </div>
        </figure>
      </div>

      <Podcast />
    </section>
  )
}
