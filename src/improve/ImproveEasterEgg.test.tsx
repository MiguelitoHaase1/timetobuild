import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { expect, it, vi } from 'vitest'

vi.mock('./ImproveApp', () => ({ default: () => <div>overlay</div> }))
import { ImproveEasterEgg } from './ImproveEasterEgg'

function Where() {
  return <span data-testid="path">{useLocation().pathname}</span>
}

function at(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="*" element={<Where />} />
      </Routes>
      <ImproveEasterEgg />
    </MemoryRouter>,
  )
}

it('/improve unlocks the overlay and lands on the home page', async () => {
  sessionStorage.clear()
  at('/improve')
  expect(await screen.findByText('overlay')).toBeInTheDocument()
  expect(screen.getByTestId('path').textContent).toBe('/')
})

it('the plain home page stays clean', () => {
  sessionStorage.clear()
  at('/')
  expect(screen.queryByText('overlay')).not.toBeInTheDocument()
})
