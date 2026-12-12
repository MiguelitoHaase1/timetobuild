import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { SlidesCue } from './SlidesCue'

const toggleName = 'Or swipe it in eight slides'

describe('SlidesCue', () => {
  it('is one quiet line of text while closed: no thumbnail, no slides', () => {
    render(<SlidesCue />)
    const toggle = screen.getByRole('button', { name: toggleName })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByTestId('hero-slides').querySelector('img')).toBeNull()
    expect(screen.queryByRole('region', { name: 'Slides' })).not.toBeInTheDocument()
  })

  it('opens the eight slides in place, no pop-up, and puts focus on them', async () => {
    render(<SlidesCue />)
    const toggle = screen.getByRole('button', { name: toggleName })
    await userEvent.click(toggle)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    const box = screen.getByTestId('hero-slides')
    const deck = within(box).getByRole('region', { name: 'Slides' })
    expect(deck).toHaveFocus()
    const slides = within(deck).getAllByRole('img')
    expect(slides.map((slide) => slide.getAttribute('src'))).toEqual([1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/slides/slide-${n}.jpg`))
    expect(slides[0]).toHaveAccessibleName('Coding got 10× faster. Did your apps get 10× better?')
  })

  it('steps through the slides with next, back and the dots', async () => {
    render(<SlidesCue />)
    await userEvent.click(screen.getByRole('button', { name: toggleName }))
    expect(screen.getByTestId('slide-position')).toHaveTextContent('Slide 1 of 8')
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(screen.getByTestId('slide-position')).toHaveTextContent('Slide 2 of 8')
    // The arrow keys also work while focus is on a button.
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByTestId('slide-position')).toHaveTextContent('Slide 3 of 8')
    await userEvent.click(screen.getByRole('button', { name: 'Go to slide 8' }))
    expect(screen.getByTestId('slide-position')).toHaveTextContent('Slide 8 of 8')
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeDisabled()
  })

  it.each([
    ['the visible close button', () => userEvent.click(screen.getByRole('button', { name: 'Close the slides' }))],
    ['Escape', () => userEvent.keyboard('{Escape}')],
    ['the line itself', () => userEvent.click(screen.getByRole('button', { name: toggleName }))],
  ])('closes with %s and hands focus back to the line', async (_way, closeIt) => {
    render(<SlidesCue />)
    const toggle = screen.getByRole('button', { name: toggleName })
    await userEvent.click(toggle)
    await closeIt()
    expect(screen.queryByRole('region', { name: 'Slides' })).not.toBeInTheDocument()
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  // The next arrow disables itself on the last slide, which used to drop focus and leave Escape dead.
  it('still closes with Escape after stepping to the last slide with the next arrow', async () => {
    render(<SlidesCue />)
    const toggle = screen.getByRole('button', { name: toggleName })
    await userEvent.click(toggle)
    const next = screen.getByRole('button', { name: 'Next slide' })
    for (let slide = 1; slide < 8; slide++) await userEvent.click(next)
    expect(screen.getByRole('region', { name: 'Slides' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('makes the last slide a way to book 15 minutes', async () => {
    render(<SlidesCue />)
    await userEvent.click(screen.getByRole('button', { name: toggleName }))
    const book = screen.getByRole('link', { name: /Book 15 minutes/i })
    expect(book).toHaveAttribute('href', 'https://hej-michael.lovable.app')
    expect(book.querySelector('img')).toHaveAttribute('src', '/slides/slide-8.jpg')
  })
})
