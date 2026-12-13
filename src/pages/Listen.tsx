import { podcast } from '@/content'
import { useAnalytics, useMediaQuery } from '@/hooks'
import { Footer } from '@/lab/Footer'
import { LogoHeader } from '@/lab/Header'
import { Note, PlayButton, SaveButton, SeekBar, SkipButtons } from '@/lab/PodcastPlayer'
import { usePodcast } from '@/lab/usePodcast'
import { useSavePodcast } from '@/lab/useSavePodcast'

/**
 * /listen: only the podcast. It is what the link from Save opens (Michael, 13 Dec 2026: "whenever I get a link I can always run that
 * as a play at some other point"), so it works at every width, and the address stays what it is.
 */
export function Listen() {
  const { trackEvent, EVENTS } = useAnalytics()
  const player = usePodcast()
  const { save, saved, clearSaved } = useSavePodcast()
  const phone = useMediaQuery('(max-width: 767px)')
  const { label, heading, lead, download, read } = podcast.listenPage

  return (
    <div id="top" className="ln-page">
      <div className="ln-margin ln-margin--close ln-margin--short">
        <LogoHeader />
        <main className="contents">
          <section className="ln-section gap-8">
            <div className="ln-stack">
              <p className="ln-label">{label}</p>
              <h1 className="ln-h2">{heading[0]}<span className="ln-marker">{heading[1]}</span></h1>
              <p className="ln-measure">{lead}</p>
            </div>
            <div role="region" aria-label={podcast.label} data-testid="podcast" className="ln-listen ln-listen--page">
              <audio {...player.audioProps} data-testid="podcast-audio" />
              <div className="ln-listen__row">
                <SaveButton onSave={save} />
                <SkipButtons player={player} />
              </div>
              <div className="ln-listen__row ln-listen__row--play">
                <div className="ln-listen__main">
                  <SeekBar player={player} />
                  <Note player={player} saved={saved} quiet={phone ? podcast.locked : ''} />
                </div>
                <PlayButton player={player} onPress={clearSaved} />
              </div>
            </div>
            <div className="ln-mono -my-3 flex flex-wrap gap-x-7">
              <a href={podcast.download} onClick={() => trackEvent(EVENTS.PODCAST_DOWNLOAD)} className="ln-link inline-block py-3">{download}</a>
              <a href="/" className="ln-link inline-block py-3">{read} <span aria-hidden="true">→</span></a>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}
