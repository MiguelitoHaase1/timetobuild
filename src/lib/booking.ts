/**
 * Booking a call with Michael. The calendar itself lives behind his booking page (hej-michael.lovable.app):
 * it knows when he is free, checks again right before it books, and sends the invitation.
 * vercel.json passes /api/booking/* on to it, and vite.config.ts does the same in development.
 */
export const CALL_LENGTHS = [15, 30, 45, 60] as const
export type CallLength = (typeof CALL_LENGTHS)[number]

const ZONE = 'Europe/Copenhagen'
/** Enough to choose from, few enough to read on a phone. */
const TIMES_PER_DAY = 8

const dayFormat = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, weekday: 'short', day: 'numeric', month: 'short' })
const timeFormat = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, hour: '2-digit', minute: '2-digit' })
const longDayFormat = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, weekday: 'long', day: 'numeric', month: 'long' })

export const startTime = (slot: string) => timeFormat.format(new Date(slot))
export const endTime = (slot: string, minutes: CallLength) => timeFormat.format(new Date(Date.parse(slot) + minutes * 60_000))
/** "Tuesday 15 December, 10:00–10:15" */
export const longTime = (slot: string, minutes: CallLength) =>
  `${longDayFormat.format(new Date(slot))}, ${startTime(slot)}–${endTime(slot, minutes)}`

/** At most `max` items, spread evenly, first and last included. */
function spread<T>(items: T[], max: number): T[] {
  if (items.length <= max) return items
  return Array.from({ length: max }, (_, index) => items[Math.round((index * (items.length - 1)) / (max - 1))])
}

export interface BookingDay {
  day: string
  slots: string[]
}

/** The open times, day by day in Copenhagen time. */
export function byDay(slots: string[]): BookingDay[] {
  const days = new Map<string, string[]>()
  for (const slot of slots) {
    const day = dayFormat.format(new Date(slot))
    days.set(day, [...(days.get(day) ?? []), slot])
  }
  return Array.from(days, ([day, all]) => ({ day, slots: spread(all, TIMES_PER_DAY) }))
}

/** Throws when the calendar can't be read, so "no open times" is never shown by mistake. */
export async function fetchSlots(minutes: CallLength): Promise<string[]> {
  const response = await fetch(`/api/booking/slots?duration=${minutes}`)
  if (!response.ok) throw new Error(`Open times: ${response.status}`)
  const result = (await response.json()) as { slots: string[]; error: boolean }
  if (result.error) throw new Error('Open times: the calendar did not answer')
  return result.slots
}

export interface BookingRequest {
  start: string
  duration: CallLength
  email: string
  note: string
  /** Empty means Google Meet. */
  location: string
}

/**
 * 'taken': somebody or something filled the time since the list was loaded.
 * 'unknown': no clear answer came back, so the meeting may be booked. Never offer a plain retry then, or it gets booked twice.
 */
export type BookingResult = 'booked' | 'taken' | 'invalid' | 'failed' | 'unknown'

const ANSWERS: Record<string, BookingResult> = { unavailable: 'taken', invalid: 'invalid', error: 'failed' }

export async function book(request: BookingRequest): Promise<BookingResult> {
  try {
    const response = await fetch('/api/booking/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(30_000),
    })
    const result = (await response.json()) as { booked: boolean; reason: string }
    return result.booked ? 'booked' : (ANSWERS[result.reason] ?? 'unknown')
  } catch {
    return 'unknown'
  }
}
