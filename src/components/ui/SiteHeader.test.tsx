import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { SiteHeader } from './SiteHeader'

describe('SiteHeader', () => {
  it('signs the page with a TTB mark, not MH', () => {
    render(<SiteHeader />)
    const mark = screen.getByTestId('ttb-mark')
    expect(mark).toHaveTextContent('TTB')
    expect(screen.queryByTestId('maker-mark')).not.toBeInTheDocument()
  })
})
