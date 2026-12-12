import { FormEvent, ReactNode, useEffect, useId, useMemo, useRef, useState } from 'react'
import { contact } from '@/content'
import { useAnalytics } from '@/hooks'
import { CALL_LENGTHS, book, byDay, endTime, fetchSlots, longTime, startTime, type BookingRequest, type BookingResult, type CallLength } from '@/lib/booking'
import { HoldToTalk } from './HoldToTalk'
import { PortalDialog } from './PortalDialog'

const MAX_TEXT = 1000
const RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2'
/** `ph-no-capture` keeps what a guest writes out of the session recordings; PostHog's own input masking misses the note. */
const FIELD =
  'ph-no-capture block w-full rounded-xl border border-border-medium bg-white px-4 py-3 text-[16px] text-text-primary placeholder:text-text-muted focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/25'

/** A row of choices where exactly one is on, such as the length of the call. */
function Choice<T extends string | number>({ label, options, value, onChange }: { label: string; options: { value: T; text: string }[]; value: T; onChange: (value: T) => void }) {
  const name = useId()
  return (
    <fieldset>
      <legend className="mb-2 text-[15px] font-semibold text-text-primary">{label}</legend>
      <div className="flex gap-1 rounded-full bg-cream-panel p-1">
        {options.map((option) => (
          <label key={option.value} className="relative flex-1 cursor-pointer">
            <input type="radio" name={name} checked={option.value === value} onChange={() => onChange(option.value)} className="peer sr-only" />
            <span className="flex min-h-[40px] items-center justify-center rounded-full px-2 text-center text-[15px] font-medium text-text-secondary transition-colors duration-hover hover:text-text-primary peer-checked:bg-charcoal peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-coral peer-focus-visible:ring-offset-2">
              {option.text}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Problem({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-xl bg-coral-tint px-4 py-3 text-[15px] leading-snug text-text-primary">
      {children}
    </p>
  )
}

/** Step 1: how long, which day, what time. */
function PickTime({ minutes, onMinutes, onPick, notice, returning }: {
  minutes: CallLength
  onMinutes: (minutes: CallLength) => void
  onPick: (slot: string) => void
  notice: string
  /** Back from step 2, where the focused button has just gone. */
  returning: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (returning) ref.current?.focus()
  }, [returning])
  /** null while loading. */
  const [slots, setSlots] = useState<string[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [chosenDay, setChosenDay] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // A slow answer for 15 minutes must not overwrite the one for 30.
    let current = true
    setSlots(null)
    setFailed(false)
    fetchSlots(minutes).then(
      (open) => current && setSlots(open),
      () => current && setFailed(true)
    )
    return () => {
      current = false
    }
  }, [minutes, attempt])

  const days = useMemo(() => byDay(slots ?? []), [slots])
  const active = days.find(({ day }) => day === chosenDay) ?? days[0]

  return (
    <div ref={ref} tabIndex={-1} className="space-y-6 focus:outline-none">
      {notice && <Problem>{notice}</Problem>}
      <Choice label="How long?" options={CALL_LENGTHS.map((length) => ({ value: length, text: `${length} min` }))} value={minutes} onChange={onMinutes} />

      {failed ? (
        <div className="space-y-4">
          <Problem>
            I can't reach my calendar right now. Try again, or write to{' '}
            <a href={`mailto:${contact.email}`} className="font-medium underline underline-offset-2">
              {contact.email}
            </a>
            .
          </Problem>
          <button type="button" onClick={() => setAttempt(attempt + 1)} className="btn-secondary">
            Try again
          </button>
        </div>
      ) : slots === null ? (
        <div role="status">
          <p className="mb-3 text-[15px] text-text-secondary">Finding open times…</p>
          <div aria-hidden="true" className="grid animate-pulse grid-cols-2 gap-2 motion-reduce:animate-none sm:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <span key={index} className="h-16 rounded-xl bg-cream-panel" />
            ))}
          </div>
        </div>
      ) : !active ? (
        <p className="text-[16px] text-text-secondary">No open times for {minutes} minutes in the next month. Try a shorter call.</p>
      ) : (
        <div>
          <p className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 text-[15px] font-semibold text-text-primary">
            When? <span className="text-[14px] font-normal text-text-secondary">Copenhagen time</span>
          </p>
          <div role="group" aria-label="Day" className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:-mx-8 sm:px-8">
            {days.map(({ day }) => (
              <button
                key={day}
                type="button"
                aria-pressed={day === active.day}
                onClick={() => setChosenDay(day)}
                className={`min-h-[44px] shrink-0 rounded-full border px-4 text-[15px] font-medium transition-colors duration-hover ${RING} ${
                  day === active.day ? 'border-charcoal bg-charcoal text-white' : 'border-border-medium bg-white text-text-primary hover:border-coral'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
          <ul aria-label={`Open times, ${active.day}`} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {active.slots.map((slot) => (
              <li key={slot}>
                <button
                  type="button"
                  aria-label={`${startTime(slot)} to ${endTime(slot, minutes)}`}
                  onClick={() => onPick(slot)}
                  className={`flex h-16 w-full flex-col items-center justify-center rounded-xl border border-border-medium bg-white transition-colors duration-hover hover:border-coral hover:bg-coral-tint ${RING}`}
                >
                  <span className="text-[17px] font-semibold leading-tight text-text-primary">{startTime(slot)}</span>
                  <span className="text-[13px] leading-tight text-text-secondary">until {endTime(slot, minutes)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

interface Details {
  email: string
  place: 'meet' | 'other'
  location: string
  note: string
}

const PROBLEMS: Record<Exclude<BookingResult, 'booked' | 'taken'>, string> = {
  invalid: 'Check your email address. Something in it looks wrong.',
  failed: `That didn't go through. Try again, or write to ${contact.email}.`,
  unknown: `I got no answer, so you may be booked already. Look for the invitation in your inbox before you try again, or write to ${contact.email}.`,
}

/** Step 2: who, where, and what about. */
function YourDetails({ slot, minutes, details, onDetails, onBack, sending, onSend }: {
  slot: string
  minutes: CallLength
  details: Details
  onDetails: (change: Partial<Details>) => void
  onBack: () => void
  sending: boolean
  /** Resolves to what went wrong, or to nothing when the pop-up has moved on. */
  onSend: (request: BookingRequest) => Promise<keyof typeof PROBLEMS | undefined>
}) {
  const id = useId()
  const [problem, setProblem] = useState('')
  const [talking, setTalking] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)
  useEffect(() => emailRef.current?.focus(), [])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (sending || talking) return
    const email = details.email.trim()
    const location = details.place === 'other' ? details.location.trim() : ''
    if (!/^\S+@\S+\.\S+$/.test(email)) return setProblem('Add your email, so the invitation can reach you.')
    if (details.place === 'other' && !location) return setProblem('Add the place, or choose Google Meet.')
    setProblem('')
    const result = await onSend({ start: slot, duration: minutes, email, note: details.note.trim(), location })
    if (result) setProblem(PROBLEMS[result])
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div>
        <button type="button" aria-disabled={sending} onClick={onBack} className={`-ml-1 inline-flex min-h-[44px] items-center gap-1.5 rounded-button px-1 text-[15px] font-medium text-text-secondary hover:text-text-primary ${RING}`}>
          <span aria-hidden="true">←</span> Other times
        </button>
        <p className="font-heading text-[20px] font-semibold leading-tight text-text-primary sm:text-[24px]">{longTime(slot, minutes)}</p>
        <p className="mt-1 text-[15px] text-text-secondary">{minutes} minutes, Copenhagen time</p>
      </div>

      <div>
        <label htmlFor={`${id}-email`} className="mb-2 block text-[15px] font-semibold text-text-primary">
          Your email
        </label>
        <input ref={emailRef} id={`${id}-email`} type="email" autoComplete="email" maxLength={200} placeholder="you@company.com" value={details.email} onChange={(event) => onDetails({ email: event.target.value })} className={FIELD} />
      </div>

      <div className="space-y-2">
        <Choice
          label="Where?"
          options={[
            { value: 'meet', text: 'Google Meet' },
            { value: 'other', text: 'Another place' },
          ]}
          value={details.place}
          onChange={(place) => onDetails({ place })}
        />
        {details.place === 'other' && (
          <input type="text" aria-label="The place" maxLength={MAX_TEXT} placeholder="Your office, a café, a phone number" value={details.location} onChange={(event) => onDetails({ location: event.target.value })} className={FIELD} />
        )}
      </div>

      <div>
        <label htmlFor={`${id}-note`} className="mb-2 block text-[15px] font-semibold text-text-primary">
          What do you want to talk about? <span className="font-normal text-text-secondary">Optional</span>
        </label>
        <textarea id={`${id}-note`} rows={3} maxLength={MAX_TEXT} placeholder="Your name, your role and what's on your mind" value={details.note} readOnly={talking} onChange={(event) => onDetails({ note: event.target.value })} className={`${FIELD} mb-2`} />
        <HoldToTalk value={details.note} onChange={(note) => onDetails({ note })} onActiveChange={setTalking} maxLength={MAX_TEXT} />
      </div>

      {problem && <Problem>{problem}</Problem>}
      {/* Not `disabled`: that would drop the keyboard focus out of the pop-up. */}
      <button type="submit" aria-disabled={sending || talking} className={`min-h-[52px] w-full rounded-button bg-coral px-6 text-[17px] font-medium text-white transition-colors duration-hover hover:bg-ember-deep aria-disabled:opacity-60 ${RING}`}>
        {sending ? 'Booking…' : 'Confirm the meeting'}
      </button>
    </form>
  )
}

/** Step 3. */
function Booked({ meeting, onClose }: { meeting: BookingRequest; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <div ref={ref} tabIndex={-1} role="status" className="focus:outline-none">
      <p className="font-heading text-[20px] font-semibold leading-tight text-text-primary sm:text-[24px]">{longTime(meeting.start, meeting.duration)}</p>
      <p className="ph-no-capture mt-2 text-[16px] leading-relaxed text-text-secondary">
        Copenhagen time. Where: {meeting.location || 'Google Meet'}. The invitation is on its way to {meeting.email}.
      </p>
      <button type="button" onClick={onClose} className="btn-primary mt-6">
        Done
      </button>
    </div>
  )
}

const NO_DETAILS: Details = { email: '', place: 'meet', location: '', note: '' }

/** Pick a time, say where, confirm: the invitation comes from Michael's own calendar. Nothing about who he is, since the page says that. */
export function BookingModal({ onClose }: { onClose: () => void }) {
  const { trackEvent, EVENTS } = useAnalytics()
  const [minutes, setMinutes] = useState<CallLength>(15)
  const [slot, setSlot] = useState('')
  /** Exactly what was sent, so the confirmation can't drift from the invitation. */
  const [booked, setBooked] = useState<BookingRequest | null>(null)
  const [sending, setSending] = useState(false)
  const [returning, setReturning] = useState(false)
  const [notice, setNotice] = useState('')
  const [details, setDetails] = useState(NO_DETAILS)

  const pick = (next: string) => {
    setNotice('')
    setSlot(next)
  }

  const backToTimes = (why = '') => {
    setNotice(why)
    setReturning(true)
    setSlot('')
  }

  const send = async (request: BookingRequest) => {
    setSending(true)
    const result = await book(request)
    setSending(false)
    if (result === 'booked') {
      trackEvent(EVENTS.BOOKING_CONFIRMED, { minutes: request.duration, place: request.location ? 'other' : 'meet' })
      setBooked(request)
    } else if (result === 'taken') backToTimes('That time was just taken. Choose another one.')
    else return result
  }

  /** The pop-up stays until the answer is in: a booking you can't see is one you make twice. */
  const unlessSending = (action: () => void) => () => {
    if (!sending) action()
  }

  return (
    <PortalDialog isOpen onClose={unlessSending(onClose)} title={booked ? "You're booked" : 'Book a call with me'} testId="booking" size="narrow">
      {booked ? (
        <Booked meeting={booked} onClose={onClose} />
      ) : slot ? (
        <YourDetails
          slot={slot}
          minutes={minutes}
          details={details}
          onDetails={(change) => setDetails((current) => ({ ...current, ...change }))}
          onBack={unlessSending(() => backToTimes())}
          sending={sending}
          onSend={send}
        />
      ) : (
        <PickTime minutes={minutes} onMinutes={setMinutes} onPick={pick} notice={notice} returning={returning} />
      )}
    </PortalDialog>
  )
}
