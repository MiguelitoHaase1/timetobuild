import { act, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'

let exitFromOverlay: () => void = () => {}
vi.mock('./ImproveApp', () => ({
  default: ({ onExit }: { onExit: () => void }) => {
    exitFromOverlay = onExit
    return <div>overlay</div>
  },
}))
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

beforeEach(() => sessionStorage.clear())

it('/improve shows the overlay and keeps the /improve address', async () => {
  at('/improve')
  expect(await screen.findByText('overlay')).toBeInTheDocument()
  expect(screen.getByTestId('path').textContent).toBe('/improve')
})

it('the plain home page stays clean, even in a tab that used improve mode before', () => {
  sessionStorage.setItem('improve.active', '1')
  at('/')
  expect(screen.queryByText('overlay')).not.toBeInTheDocument()
})

it('leaving improve mode on /improve goes to the plain home page', async () => {
  at('/improve')
  await screen.findByText('overlay')
  act(() => exitFromOverlay())
  expect(screen.getByTestId('path').textContent).toBe('/')
  expect(screen.queryByText('overlay')).not.toBeInTheDocument()
})
