import { describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'
import { follows, render, screen } from '@/test/test-utils'
import { StorySection } from './StorySection'

const setUp = () =>
  render(
    <StorySection id="test" testId="test-section" trackAs="test" tone="white" part={2} label="The small line" heading="The headline" sentence="One sentence." explore="Explore it" mark="bill">
      <p>The detail</p>
    </StorySection>
  )

describe('StorySection', () => {
  it('starts closed: the small line, the headline, one sentence and the button, in that order', () => {
    setUp()
    const parts = [screen.getByText('The small line'), screen.getByRole('heading', { level: 2 }), screen.getByText('One sentence.'), screen.getByRole('button')]
    for (let i = 1; i < parts.length; i++) expect(follows(parts[i - 1], parts[i])).toBe(true)
    expect(screen.getByRole('img', { name: 'Part 2 of 4' })).toBeInTheDocument()
    expect(screen.queryByText('The detail')).not.toBeInTheDocument()
  })

  it('unfolds and folds up with the same button', async () => {
    setUp()
    const toggle = screen.getByRole('button', { name: 'Explore it' })
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveTextContent('Show less')
    // Several sections can be open at once, so the name says which one this closes.
    expect(toggle).toHaveAccessibleName('Show less: The small line')
    expect(document.getElementById(toggle.getAttribute('aria-controls')!)).toContainElement(screen.getByText('The detail'))
    await userEvent.click(toggle)
    expect(toggle).toHaveTextContent('Explore it')
    expect(screen.queryByText('The detail')).not.toBeInTheDocument()
  })

  it('folds up from the end of the detail too, and hands focus back to the button at the top', async () => {
    setUp()
    const toggle = screen.getByRole('button', { name: 'Explore it' })
    await userEvent.click(toggle)
    await userEvent.click(screen.getByTestId('story-close'))
    expect(screen.queryByText('The detail')).not.toBeInTheDocument()
    expect(toggle).toHaveFocus()
  })
})
