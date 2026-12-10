import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { mockReducedMotion, render, screen } from '@/test/test-utils'
import { DeliverableArt } from './DeliverableArt'

describe('DeliverableArt', () => {
  it('draws the discovery loop: nine rituals in three groups, around a customer', () => {
    render(<DeliverableArt name="discovery" />)
    const art = screen.getByTestId('deliverable-art')
    expect(art).toHaveAttribute('data-art', 'discovery')
    expect(art.querySelectorAll('[data-part="ritual"]')).toHaveLength(9)
    expect(art.querySelectorAll('[data-part="ritual-group"]')).toHaveLength(3)
    expect(art.querySelectorAll('[data-part="customer"]')).toHaveLength(1)
  })

  it('draws the team: five roles in two rings around the factory, each with an agent', () => {
    render(<DeliverableArt name="team" />)
    const art = screen.getByTestId('deliverable-art')
    expect(art.querySelectorAll('[data-part="factory"]')).toHaveLength(1)
    expect(art.querySelectorAll('[data-ring="factory"] [data-part="role"]')).toHaveLength(3)
    expect(art.querySelectorAll('[data-ring="customers"] [data-part="role"]')).toHaveLength(2)
    expect(art.querySelectorAll('[data-part="agent"]')).toHaveLength(5)
  })

  it('draws the service model: the factory, two roles, and three customers who each get their own shape', () => {
    render(<DeliverableArt name="service" />)
    const art = screen.getByTestId('deliverable-art')
    expect(art.querySelectorAll('[data-part="factory"]')).toHaveLength(1)
    expect(art.querySelectorAll('[data-part="role"]')).toHaveLength(2)
    const shapes = Array.from(art.querySelectorAll('[data-part="customer"]')).map((customer) => customer.getAttribute('data-shape'))
    expect(shapes).toHaveLength(3)
    expect(new Set(shapes).size).toBe(3)
  })

  it('is decoration: hidden from screen readers, with no text in it', () => {
    render(<DeliverableArt name="team" />)
    const art = screen.getByTestId('deliverable-art')
    expect(art).toHaveAttribute('aria-hidden', 'true')
    expect(art).toHaveTextContent('')
  })

  it('moves by default and stands still, complete, for reduced motion', () => {
    const { unmount } = render(<DeliverableArt name="service" />)
    expect(screen.getByTestId('deliverable-art')).toHaveAttribute('data-motion', 'moving')
    unmount()
    const restore = mockReducedMotion(true)
    render(<DeliverableArt name="service" />)
    const art = screen.getByTestId('deliverable-art')
    expect(art).toHaveAttribute('data-motion', 'static')
    expect(art.querySelectorAll('[data-part="customer"]')).toHaveLength(3)
    restore()
  })

  it('keeps all its motion in CSS behind prefers-reduced-motion: no-preference, on transform and opacity only', () => {
    const css = readFileSync('src/index.css', 'utf8')
    const gate = css.indexOf('@media (prefers-reduced-motion: no-preference)')
    const rules = [...css.matchAll(/\.deliver-[\w-]+\s*\{[^}]*animation:/g)]
    expect(rules.length).toBeGreaterThan(0)
    for (const rule of rules) expect(rule.index).toBeGreaterThan(gate)
    const frames = [...css.matchAll(/@keyframes deliver-[\w-]+\s*\{((?:[^{}]*\{[^{}]*\})*)\s*\}/g)]
    expect(frames.length).toBeGreaterThan(0)
    for (const [, body] of frames) {
      const properties = [...body.matchAll(/([\w-]+)\s*:/g)].map((match) => match[1])
      for (const property of properties) expect(['transform', 'opacity']).toContain(property)
    }
  })
})
