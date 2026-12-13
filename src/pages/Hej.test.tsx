import { existsSync, readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { render, screen } from '@/test/test-utils'
import { hej } from '@/content'
import { Hej } from './Hej'

const fetchMock = vi.fn(async (url: string) => Response.json({ slots: url ? ['2026-12-14T09:00:00.000Z'] : [], error: false }))
beforeEach(() => {
  fetchMock.mockClear()
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => {
  vi.unstubAllGlobals()
  history.replaceState(null, '', '/')
})

const open = (path: string) => {
  history.replaceState(null, '', path)
  return render(<Routes><Route path="/hej/:length?" element={<Hej />} /></Routes>)
}

describe('Hej', () => {
  it('has the same words, links and slides as the Lovable page', async () => {
    open('/hej')
    expect(screen.getByRole('heading', { level: 1, name: "Hi, I'm Michael." })).toBeInTheDocument()
    expect(document.body).toHaveTextContent('15 minutes · Copenhagen time · Monday–Friday')
    for (const line of [hej.story.caption, hej.story.lead, hej.story.body]) expect(document.body).toHaveTextContent(line)
    const href = (name: RegExp) => screen.getByRole('link', { name }).getAttribute('href')
    expect(href(/michael@timetobuild/)).toBe('mailto:michael@timetobuild.ai')
    expect(href(/93 86 46 47/)).toBe('tel:+4593864647')
    expect(href(/LinkedIn/)).toContain('linkedin.com/in/')
    expect(href(/Read more/)).toBe('/')
    expect(hej.slides).toHaveLength(8)
    for (const { src, alt } of hej.slides) {
      expect(existsSync(`public${src}`), src).toBe(true)
      expect(screen.getByAltText(alt)).toHaveAttribute('src', src)
    }
    expect(await screen.findByRole('button', { name: '10:00 to 10:15' })).toBeInTheDocument()
  })

  it.each([['/hej', 15], ['/hej/30mins', 30], ['/hej/45mins', 45], ['/hej/60mins', 60]])('%s asks for %i minutes', async (path, minutes) => {
    open(path)
    expect(screen.getByRole('radio', { name: `${minutes} min` })).toBeChecked()
    expect(document.body).toHaveTextContent(`${minutes} minutes · Copenhagen time`)
    expect(fetchMock).toHaveBeenCalledWith(`/api/booking/slots?duration=${minutes}`)
  })

  it('puts the length of the call in the address, so the link can be shared', async () => {
    open('/hej')
    await userEvent.click(screen.getByRole('radio', { name: '45 min' }))
    expect(location.pathname).toBe('/hej/45mins')
    await userEvent.click(screen.getByRole('radio', { name: '15 min' }))
    expect(location.pathname).toBe('/hej')
  })

  it('steps back while a guest fills in the details', async () => {
    open('/hej')
    const story = document.getElementById('story')!
    await userEvent.click(await screen.findByRole('button', { name: '10:00 to 10:15' }))
    expect(story.inert).toBe(true)
    await userEvent.click(screen.getByRole('button', { name: /Other times/ }))
    expect(story.inert).toBe(false)
  })

  it('is a page of its own on the live site, with its own title', () => {
    const { rewrites } = JSON.parse(readFileSync('vercel.json', 'utf8'))
    expect(rewrites).toContainEqual({ source: '/hej', destination: '/hej.html' })
    expect(rewrites).toContainEqual({ source: '/hej/:length(30mins|45mins|60mins)', destination: '/hej.html' })
    expect(readFileSync('vite.config.ts', 'utf8')).toContain("'hej.html'")
    const page = readFileSync('hej.html', 'utf8')
    expect(page).toContain('<title>Book a call with Michael Haase | Time To Build</title>')
    expect(page).toContain('https://www.timetobuild.ai/improve/overlay.js')
  })
})
