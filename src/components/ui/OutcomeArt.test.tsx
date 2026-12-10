import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { mockReducedMotion, render, screen } from '@/test/test-utils'
import { OutcomeArt } from './OutcomeArt'

describe('OutcomeArt', () => {
  it('draws the defended core: one factory behind a shield and a moat, competitors stopped outside', () => {
    render(<OutcomeArt name="defend" />)
    const art = screen.getByTestId('outcome-art')
    expect(art).toHaveAttribute('data-art', 'defend')
    expect(art.querySelectorAll('[data-part="factory"]')).toHaveLength(1)
    expect(art.querySelectorAll('[data-part="shield"]')).toHaveLength(1)
    expect(art.querySelectorAll('[data-part="moat"]')).toHaveLength(1)
    expect(art.querySelectorAll('[data-part="competitor"]').length).toBeGreaterThanOrEqual(4)
  })

  it('draws the new revenue line: it sits on top of the core in every bar, and it grows', () => {
    render(<OutcomeArt name="revenue" />)
    const art = screen.getByTestId('outcome-art')
    expect(art).toHaveAttribute('data-art', 'revenue')
    expect(art.querySelectorAll('[data-part="factory"]')).toHaveLength(1)
    expect(art.querySelectorAll('[data-part="trend"]')).toHaveLength(1)
    const number = (element: Element, name: string) => Number(element.getAttribute(name))
    const core = Array.from(art.querySelectorAll('[data-part="core-revenue"]'))
    const added = Array.from(art.querySelectorAll('[data-part="new-revenue"]'))
    expect(core).toHaveLength(4)
    expect(added).toHaveLength(4)
    // The core stays level.
    expect(new Set(core.map((bar) => number(bar, 'height'))).size).toBe(1)
    added.forEach((bar, index) => {
      // On top of the core, not beside it.
      expect(number(bar, 'x')).toBe(number(core[index], 'x'))
      expect(number(bar, 'y') + number(bar, 'height')).toBeLessThanOrEqual(number(core[index], 'y'))
      if (index > 0) expect(number(bar, 'height')).toBeGreaterThan(number(added[index - 1], 'height'))
    })
  })

  it('is decoration: hidden from screen readers, with no text in it', () => {
    render(<OutcomeArt name="defend" />)
    const art = screen.getByTestId('outcome-art')
    expect(art).toHaveAttribute('aria-hidden', 'true')
    expect(art).toHaveTextContent('')
  })

  it('waits to be scrolled into view before it plays', () => {
    render(<OutcomeArt name="revenue" />)
    const art = screen.getByTestId('outcome-art')
    expect(art).toHaveAttribute('data-motion', 'moving')
    expect(art).toHaveAttribute('data-play', 'waiting')
  })

  it('stands complete and still for reduced motion, without waiting for a scroll', () => {
    const restore = mockReducedMotion(true)
    render(<OutcomeArt name="revenue" />)
    const art = screen.getByTestId('outcome-art')
    expect(art).toHaveAttribute('data-motion', 'static')
    expect(art).toHaveAttribute('data-play', 'in')
    expect(art.querySelectorAll('[data-part="new-revenue"]')).toHaveLength(4)
    restore()
  })

  it('keeps all its motion in CSS behind prefers-reduced-motion: no-preference, on transform and opacity only', () => {
    const css = readFileSync('src/index.css', 'utf8')
    const gate = css.indexOf('@media (prefers-reduced-motion: no-preference)')
    // Anything that animates, transitions or hides a part of the drawing.
    const rules = [...css.matchAll(/[^{}]*\.gain-[\w-]+[^{}]*\{[^}]*(animation|transition|opacity|transform):/g)]
    expect(rules.length).toBeGreaterThan(0)
    for (const rule of rules) expect(rule.index).toBeGreaterThan(gate)
    const frames = [...css.matchAll(/@keyframes gain-[\w-]+\s*\{((?:[^{}]*\{[^{}]*\})*)\s*\}/g)]
    expect(frames.length).toBeGreaterThan(0)
    for (const [, body] of frames) {
      const properties = [...body.matchAll(/([\w-]+)\s*:/g)].map((match) => match[1])
      for (const property of properties) expect(['transform', 'opacity']).toContain(property)
    }
    for (const [transition] of css.matchAll(/\.gain-[^{}]*\{[^}]*transition:[^;]*;/g)) {
      expect(transition).not.toMatch(/transition:\s*all/)
    }
  })
})
