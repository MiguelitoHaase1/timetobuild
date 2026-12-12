import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render } from '@testing-library/react'
import { useSectionTracking } from './useSectionTracking'

const trackEvent = vi.hoisted(() => vi.fn())
vi.mock('./useAnalytics', () => ({ useAnalytics: () => ({ trackEvent }) }))

const SCREEN = 800
let report: (shown: number, sectionHeight: number) => void

/** The observer, driven by hand: how many pixels of the section are on screen, and how tall the section is. */
class FakeObserver {
  constructor(callback: (entries: unknown[]) => void) {
    report = (shown, height) =>
      act(() =>
        callback([{ isIntersecting: shown > 0, intersectionRatio: shown / height, intersectionRect: { height: shown }, rootBounds: { height: SCREEN } }])
      )
  }
  observe() {}
  disconnect() {}
}

function Section() {
  return <section ref={useSectionTracking('approach')} />
}

describe('useSectionTracking', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('IntersectionObserver', FakeObserver)
    trackEvent.mockClear()
    render(<Section />)
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('counts one visit, with the reading time, when the section unfolds while it is being read', () => {
    report(500, 500)
    vi.advanceTimersByTime(2000)
    // Unfolded: 700 of 2400 pixels on screen is under half the section, and most of the screen.
    report(700, 2400)
    vi.advanceTimersByTime(10000)
    report(500, 500)
    vi.advanceTimersByTime(1000)
    report(0, 500)
    expect(trackEvent.mock.calls).toEqual([
      ['section_view', { section: 'approach' }],
      ['section_time', { section: 'approach', seconds: 13 }],
    ])
  })

  it('does not count a section that only peeks in', () => {
    report(100, 500)
    report(0, 500)
    expect(trackEvent).not.toHaveBeenCalled()
  })
})
