import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { follows, render, screen, within } from '@/test/test-utils'
import { Shift } from './Shift'
import { shift } from '@/content'

/** The section opens closed. Most tests want it open. */
async function renderOpen() {
  const view = render(<Shift />)
  await userEvent.click(screen.getByRole('button', { name: 'What is a software factory?' }))
  return view
}

describe('Shift ("Why now")', () => {
  it('is headed "Everyone wants a software factory." with no eyebrow above it', () => {
    const { container } = render(<Shift />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Everyone wants a software factory.')
    expect(screen.queryByText('Why now')).not.toBeInTheDocument()
    expect(container).not.toHaveTextContent(/Why it is 'Time To Build'/)
  })

  it('opens closed: the heading, a small factory mark and one "What is a software factory?" button', () => {
    render(<Shift />)
    const toggle = screen.getByRole('button', { name: 'What is a software factory?' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(within(toggle).getByTestId('factory-mark')).toBeInTheDocument()
    expect(follows(screen.getByRole('heading', { level: 2 }), toggle)).toBe(true)
    expect(screen.queryByText(/Companies of every kind/)).not.toBeInTheDocument()
    expect(screen.queryByRole('figure')).not.toBeInTheDocument()
    expect(screen.queryByRole('list', { name: 'The AI tools software factories are built on' })).not.toBeInTheDocument()
  })

  it('has a short teaser line between the heading and the button, to make people open it', () => {
    render(<Shift />)
    const teaser = screen.getByTestId('why-teaser')
    expect(teaser).toHaveTextContent(
      'Your competitors are already building one. AI writes the code, and it ships faster than ever. See the whole factory in one drawing.'
    )
    // The problem waits for its own section.
    expect(teaser).not.toHaveTextContent(/leave out|pays off/)
    expect(follows(screen.getByRole('heading', { level: 2 }), teaser)).toBe(true)
    expect(follows(teaser, screen.getByRole('button', { name: 'What is a software factory?' }))).toBe(true)
  })

  it('opens and closes again from the same button', async () => {
    await renderOpen()
    const toggle = screen.getByRole('button', { name: 'What is a software factory?' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('figure', { name: /^The software factory/i })).toBeInTheDocument()
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('figure')).not.toBeInTheDocument()
  })

  it('opens on one short line about who is building them', async () => {
    const { container } = await renderOpen()
    expect(
      screen.getByText(
        'Companies of every kind are building one: a harness around AI coding tools that lets them discover, build, ship and operate software faster than ever.'
      )
    ).toBeInTheDocument()
    expect(container).not.toHaveTextContent(/That part is solved/i)
    expect(container).not.toHaveTextContent(/next chapter is already visible/i)
    expect(typeof shift.introduction).toBe('string')
  })

  it('shows the simple factory drawing, then the detailed-view button, then the tools row', async () => {
    await renderOpen()
    const picture = screen.getByRole('figure', { name: /^The software factory: six stations/i })
    expect(within(picture).getAllByTestId('factory-station')).toHaveLength(6)
    const detail = screen.getByRole('button', { name: 'See the detailed view' })
    const tools = screen.getByRole('list', { name: 'The AI tools software factories are built on' })
    expect(follows(screen.getByText(/Companies of every kind/), picture)).toBe(true)
    expect(follows(detail, tools)).toBe(true)
    expect(picture).not.toContainElement(tools)
  })

  it('lists the six coding tools, with their links', async () => {
    await renderOpen()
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
    await renderOpen()
    expect(screen.queryByText(/Lovable at the enterprise/i)).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Lovable: read how it works at the enterprise/i }))
    expect(screen.getByRole('dialog', { name: /Lovable at the enterprise/i })).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('stops at the tools row: the problem is a section of its own now', async () => {
    const { container } = await renderOpen()
    expect(container).not.toHaveTextContent(/The problem|Most factories are built for delivery|See what I deliver/)
    expect(screen.getByTestId('why-section')).toHaveClass('bg-charcoal')
    for (const key of ['statement', 'punch', 'promise', 'problemEyebrow']) expect(key in shift, key).toBe(false)
  })

  it('no longer says nobody knows their customers better', async () => {
    const { container } = await renderOpen()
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
