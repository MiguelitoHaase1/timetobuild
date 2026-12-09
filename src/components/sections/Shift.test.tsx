import { describe, it, expect, vi, afterEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { Shift } from './Shift'
import { shift } from '@/content'

const follows = (first: Element, second: Element) =>
  Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING)

function preferReducedMotion(reduce: boolean) {
  vi.mocked(window.matchMedia).mockImplementation(
    (query: string) =>
      ({
        matches: reduce && query.includes('prefers-reduced-motion'),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
      }) as unknown as MediaQueryList
  )
}

describe('Shift ("Why now")', () => {
  afterEach(() => preferReducedMotion(false))

  it('is headed "Everyone wants a software factory." under the Why now eyebrow', () => {
    const { container } = render(<Shift />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Everyone wants a software factory.')
    expect(screen.getByText('Why now')).toBeInTheDocument()
    expect(container).not.toHaveTextContent(/Why it is 'Time To Build'/)
  })

  it('opens on one short line about who is building them', () => {
    const { container } = render(<Shift />)
    expect(
      screen.getByText(
        'Companies of every kind are building one: a harness around AI coding tools that lets them discover, build, ship and operate software faster than ever.'
      )
    ).toBeInTheDocument()
    expect(container).not.toHaveTextContent(/That part is solved/i)
    expect(container).not.toHaveTextContent(/next chapter is already visible/i)
    expect(typeof shift.introduction).toBe('string')
  })

  it('shows the simple factory drawing, then the detailed-view button, then the tools row', () => {
    render(<Shift />)
    const picture = screen.getByRole('figure', { name: /^The software factory: six stations/i })
    expect(within(picture).getAllByTestId('factory-station')).toHaveLength(6)
    const detail = screen.getByRole('button', { name: 'See the detailed view' })
    const tools = screen.getByRole('list', { name: 'The AI tools software factories are built on' })
    expect(follows(screen.getByText(/Companies of every kind/), picture)).toBe(true)
    expect(follows(detail, tools)).toBe(true)
    expect(picture).not.toContainElement(tools)
  })

  it('lists the six coding tools, with their links', () => {
    render(<Shift />)
    const row = screen.getByRole('list', { name: 'The AI tools software factories are built on' })
    const names = within(row)
      .getAllByRole('listitem')
      .map((item) => item.querySelector(':scope > * > span:last-child')?.textContent)
    expect(names).toEqual(['Claude Code', 'Codex', 'Cursor', 'Antigravity', 'GitHub Copilot', 'Lovable'])
    expect(within(row).getByRole('link', { name: /Antigravity/ })).toHaveAttribute('href', 'https://antigravity.google/')
    expect(within(row).getByRole('link', { name: /GitHub Copilot/ })).toHaveAttribute('href', 'https://github.com/features/copilot')
    expect(screen.getByAltText('Lovable logo')).toHaveAttribute('src', '/logos/lovable-icon.svg')
  })

  it('still opens the Lovable write-up from its chip, and Escape closes it', async () => {
    render(<Shift />)
    expect(screen.queryByText(/Lovable at the enterprise/i)).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Lovable: read how it works at the enterprise/i }))
    expect(screen.getByRole('dialog', { name: /Lovable at the enterprise/i })).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('states the problem as one big statement after the drawing, ending on "business outcomes." in coral', () => {
    render(<Shift />)
    const statement = screen.getByTestId('shift-statement')
    expect(statement).toHaveTextContent(
      'Most factories are built for delivery. Discovery decides whether they produce business outcomes.'
    )
    expect(statement.className).toMatch(/font-serif/)
    expect(statement.className).toMatch(/clamp\(2rem,5\.6vw,4\.25rem\)/)
    const punch = within(statement).getByTestId('shift-punch')
    expect(punch).toHaveTextContent(/^business outcomes\.$/)
    expect(punch).toHaveClass('text-coral')
    expect(screen.getByText('The problem')).toBeInTheDocument()
    expect(follows(screen.getByRole('list', { name: /AI tools/ }), statement)).toBe(true)
  })

  it('closes on what Michael does about it, with a link to the deliverables', () => {
    render(<Shift />)
    const promise = screen.getByText('At Time To Build, I make sure your software factory has great, fast discovery built in.')
    expect(follows(screen.getByTestId('shift-statement'), promise)).toBe(true)
    const link = screen.getByRole('link', { name: 'See what I deliver' })
    expect(link).toHaveAttribute('href', '#approach')
    expect(follows(promise, link)).toBe(true)
  })

  it('shows the whole statement at once for reduced motion', () => {
    preferReducedMotion(true)
    render(<Shift />)
    const statement = screen.getByTestId('shift-statement')
    expect(statement).toHaveTextContent(
      'Most factories are built for delivery. Discovery decides whether they produce business outcomes.'
    )
    expect(statement.innerHTML).not.toMatch(/opacity:\s*0/)
  })

  it('no longer says nobody knows their customers better', () => {
    const { container } = render(<Shift />)
    expect(container).not.toHaveTextContent(/nobody knows their customers better/i)
    expect(container).not.toHaveTextContent(/unique advantage/i)
  })

  it('has no quote carousel', () => {
    render(<Shift />)
    expect(screen.queryByRole('button', { name: /Next quote/i })).not.toBeInTheDocument()
  })

  it('uses the dot field from the film as its backdrop, not Superman', () => {
    const { container } = render(<Shift />)
    expect(screen.getByTestId('bloom-field')).toBeInTheDocument()
    expect(container.innerHTML).not.toMatch(/superman/i)
  })
})
