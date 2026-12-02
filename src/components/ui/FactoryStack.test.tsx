import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@/test/test-utils'
import { FactoryStack } from './FactoryStack'
import { shift } from '@/content'

describe('FactoryStack', () => {
  it('reads to a screen reader as one sentence', () => {
    render(<FactoryStack />)
    expect(screen.getByRole('img', { name: shift.diagram.label })).toBeInTheDocument()
  })

  it('stacks the story top to bottom: customers next, the factory today, the core under both', () => {
    render(<FactoryStack />)
    const text = screen.getByTestId('factory-stack').textContent ?? ''
    const order = ["Your customers' agents", 'Your software factory', 'Business logic'].map((label) => text.indexOf(label))
    expect(order.every((position) => position >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  it('shows the five factory stages in order and the three things customers build on', () => {
    render(<FactoryStack />)
    const [stages, core] = within(screen.getByTestId('factory-stack')).getAllByRole('list', { hidden: true })
    expect(within(stages).getAllByRole('listitem', { hidden: true }).map((item) => item.textContent?.replace('›', ''))).toEqual([
      'Discover',
      'Prototype',
      'Build',
      'Deploy',
      'Operate',
    ])
    expect(within(core).getAllByRole('listitem', { hidden: true }).map((item) => item.textContent)).toEqual([
      'Business logic',
      'APIs',
      'Data',
    ])
  })

  it('uses only words the section already says', () => {
    const prose = shift.introduction.join(' ').toLowerCase()
    for (const word of [...shift.diagram.stages, ...shift.diagram.core, 'tailored software', "customers' agents"]) {
      expect(prose).toContain(word.toLowerCase())
    }
  })
})
