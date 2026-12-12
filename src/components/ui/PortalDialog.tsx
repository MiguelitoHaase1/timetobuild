import { ReactNode, useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'

const FOCUSABLE = 'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const WIDTHS = { narrow: 'max-w-xl', default: 'max-w-5xl', wide: 'max-w-7xl' }

interface PortalDialogProps {
  isOpen: boolean
  onClose: () => void
  title: string
  /** Prefix for the test ids: `<testId>-modal` and `<testId>-backdrop`. */
  testId: string
  /** `wide` is for drawings that need six columns, `narrow` for a form. */
  size?: keyof typeof WIDTHS
  children: ReactNode
}

/**
 * A modal for content that opens from inside an animated section.
 *
 * It looks like the site's Modal but renders through a portal on document.body: sections sit
 * inside a framer-motion Reveal, and a transform traps `position: fixed` children (see FilmDialog).
 * Focus moves in on open, stays inside on Tab, and returns to the trigger on close.
 */
export function PortalDialog({ isOpen, onClose, title, testId, size = 'default', children }: PortalDialogProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  // Kept in a ref so a new onClose from a parent re-render does not re-run the focus effect.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (!panelRef.current.contains(active)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && active === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement as HTMLElement | null
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [isOpen])

  if (!isOpen) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid={`${testId}-modal`}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-3 font-sans sm:p-4"
    >
      <div data-testid={`${testId}-backdrop`} aria-hidden="true" className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div
        ref={panelRef}
        className={`relative max-h-[92vh] w-full overflow-y-auto overflow-x-hidden rounded-panel border-[1.5px] border-ink bg-cream text-left ${WIDTHS[size]}`}
      >
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b-[1.5px] border-ink bg-cream px-4 py-4 sm:px-8">
          <h2 id={titleId} className="font-heading text-[22px] font-semibold leading-tight text-text-primary sm:text-[28px]">
            {title}
          </h2>
          <button ref={closeRef} type="button" onClick={onClose} className="btn-secondary shrink-0">
            Close
          </button>
        </div>

        <div className="px-4 py-6 sm:px-8 sm:py-8">{children}</div>
      </div>
    </div>,
    document.body
  )
}
