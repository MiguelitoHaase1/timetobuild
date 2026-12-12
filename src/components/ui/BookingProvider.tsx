import { ReactNode, useCallback, useState } from 'react'
import { BookingContext, useAnalytics } from '@/hooks'
import { BookingModal } from './BookingModal'

/**
 * One booking pop-up for the whole page. It sits here, outside the sections, so its keys (Escape, the arrows)
 * don't also reach the slide deck that has a booking button of its own.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const { trackEvent, EVENTS } = useAnalytics()
  const open = useCallback(
    (from: string) => {
      trackEvent(EVENTS.CTA_CLICK_BOOKING, { location: from })
      setIsOpen(true)
    },
    [trackEvent, EVENTS]
  )

  return (
    <BookingContext.Provider value={open}>
      {children}
      {isOpen && <BookingModal onClose={() => setIsOpen(false)} />}
    </BookingContext.Provider>
  )
}
