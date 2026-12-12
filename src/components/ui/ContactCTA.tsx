import { useState } from 'react'
import { contact } from '@/content'
import { useAnalytics, useBooking } from '@/hooks'

export function ContactCTA() {
  const [showDetails, setShowDetails] = useState(false)
  const { trackEvent, EVENTS } = useAnalytics()
  const openBooking = useBooking()

  return (
    <div className="panel max-w-xl mx-auto">
      <p className="text-body text-text-primary text-center">
        {contact.mainText}{' '}
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => openBooking('contact_cta')}
          className="text-coral hover:underline font-semibold"
        >
          {contact.bookingText}
        </button>
      </p>

      {/* Expandable details */}
      {showDetails && (
        <p className="text-small text-text-secondary text-center mt-3 leading-relaxed">
          {contact.expandedText}
        </p>
      )}

      {/* Toggle */}
      <p className="text-small text-text-muted text-center mt-3">
        <button
          onClick={() => {
            setShowDetails(!showDetails)
            trackEvent(EVENTS.CTA_TOGGLE_DETAILS, {
              expanded: !showDetails,
            })
          }}
          className="text-text-secondary hover:text-coral transition-colors"
          aria-label={showDetails ? "Show less" : "Show more details"}
        >
          {showDetails ? '↑ Less' : '↓ More'}
        </button>
      </p>
    </div>
  )
}
