import { useEffect, useState } from 'react'
import { podcast } from '@/content'
import { useAnalytics } from '@/hooks'

/** How long "Link copied" stands before the usual line comes back. The address stays until play is pressed: somebody may be writing it down. */
const COPIED_FOR = 6000

const errorName = (error: unknown) => (error as { name?: string } | null)?.name

/**
 * Save: the phone's own share menu with a link to /listen, so the reader can send it to themselves or put it in their notes.
 * A link and not the file. The file is 7 MB and would have to be fetched between the tap and the menu, and Safari then refuses to
 * open the menu. A link is also the newest version every time. Who wants the file can download it on /listen.
 * Without a share menu the link is copied. If that is refused too, the address is shown.
 */
export function useSavePodcast() {
  const { trackEvent, EVENTS } = useAnalytics()
  const [saved, setSaved] = useState('')

  useEffect(() => {
    if (saved !== podcast.copied) return
    const timer = setTimeout(() => setSaved(''), COPIED_FOR)
    return () => clearTimeout(timer)
  }, [saved])

  const count = (how: 'shared' | 'cancelled' | 'copied' | 'shown') => trackEvent(EVENTS.PODCAST_SAVE, { how })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(podcast.page)
      setSaved(podcast.copied)
      count('copied')
    } catch {
      setSaved(podcast.address)
      count('shown')
    }
  }

  const save = async () => {
    setSaved('')
    if (typeof navigator.share !== 'function') return copy()
    try {
      // No text beside the link: on an iPhone, Copy would then take the text along.
      await navigator.share({ title: podcast.title, url: podcast.page })
      count('shared')
    } catch (error) {
      if (errorName(error) === 'AbortError') return count('cancelled')
      // The menu is already open, from a double tap.
      if (errorName(error) === 'InvalidStateError') return
      // Some apps' built-in browsers have the menu and refuse to open it.
      await copy()
    }
  }

  return { save, saved, clearSaved: () => setSaved('') }
}
