import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { byDay, endTime, longTime } from './booking'

describe('booking', () => {
  it('shows at most eight times a day, spread out, with the first and the last', () => {
    const slots = Array.from({ length: 27 }, (_, index) => new Date(Date.UTC(2026, 11, 14, 8, index * 15)).toISOString())
    const [{ day, slots: shown }] = byDay(slots)
    expect(day).toBe('Mon 14 Dec')
    expect(shown).toHaveLength(8)
    expect([shown[0], shown[7]]).toEqual([slots[0], slots[26]])
  })

  it('keeps Copenhagen time across the change to summer time', () => {
    expect(longTime('2027-03-26T09:00:00.000Z', 30)).toBe('Friday 26 March, 10:00–10:30')
    expect(longTime('2027-03-29T08:00:00.000Z', 30)).toBe('Monday 29 March, 10:00–10:30')
    expect(endTime('2027-03-29T08:00:00.000Z', 60)).toBe('11:00')
  })

  it('reaches the calendar on the live site, and lets the page use the microphone', () => {
    const config = JSON.parse(readFileSync('vercel.json', 'utf8'))
    expect(config.rewrites).toContainEqual({ source: '/api/booking/:path(slots|book)', destination: 'https://hej-michael.lovable.app/api/public/:path' })
    expect(JSON.stringify(config.headers)).toContain('microphone=(self)')
  })
})
