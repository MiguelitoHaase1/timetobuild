import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { ToolLogos } from './ToolLogos'
import { lovable, site } from '@/content'

const openLovable = () =>
  userEvent.click(screen.getByRole('button', { name: /Lovable: read how it works at the enterprise/i }))

describe('ToolLogos', () => {
  it('lists Lovable as one tool among the others, not first', () => {
    render(<ToolLogos label="Tools we roll out" />)
    const items = within(screen.getByRole('list', { name: 'Tools we roll out' })).getAllByRole('listitem')
    const names = items.map((item) => item.textContent)
    expect(names).toContain('Lovable')
    expect(names[0]).not.toBe('Lovable')
    expect(names.length).toBeGreaterThan(6)
  })

  it('no longer lists Kapa, Amp or OpenCode', () => {
    render(<ToolLogos label="Tools we roll out" />)
    const items = within(screen.getByRole('list', { name: 'Tools we roll out' })).getAllByRole('listitem')
    const names = items.map((item) => item.textContent)
    for (const dropped of ['Kapa', 'Amp', 'OpenCode']) expect(names).not.toContain(dropped)
  })

  it('shows the official Lovable logo on a clickable, labelled button', () => {
    render(<ToolLogos label="Tools" />)
    const button = screen.getByRole('button', { name: /Lovable: read how it works at the enterprise/i })
    expect(button).toHaveAttribute('aria-haspopup', 'dialog')
    expect(button).toHaveClass('cursor-pointer')
    expect(within(button).getByAltText('Lovable logo')).toHaveAttribute('src', '/logos/lovable-icon.svg')
  })

  it('keeps the Lovable content closed until the logo is clicked', () => {
    render(<ToolLogos label="Tools" />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.queryByText(/What your security team will ask/i)).not.toBeInTheDocument()
  })

  it('opens the Lovable content in a modal, with sources and the independence line', async () => {
    render(<ToolLogos label="Tools" />)
    await openLovable()

    const dialog = screen.getByRole('dialog', { name: /Lovable at the enterprise/i })
    expect(within(dialog).getByRole('heading', { name: /What your security team will ask/i })).toBeInTheDocument()
    expect(within(dialog).getByText(/Single sign-on with SAML or OIDC/i)).toBeInTheDocument()
    expect(within(dialog).getByText(/Not a Lovable screenshot/i)).toBeInTheDocument()
    expect(within(dialog).getByText(site.independence)).toBeInTheDocument()
    for (const source of lovable.sources) {
      for (const link of within(dialog).getAllByRole('link', { name: source.label })) {
        expect(link).toHaveAttribute('href', source.url)
      }
    }
  })

  it('closes the modal with the Close button and with Escape', async () => {
    render(<ToolLogos label="Tools" />)
    await openLovable()
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await openLovable()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('leads with the six coding tools, so a limit of six shows only those', () => {
    render(<ToolLogos label="Tools" limit={6} />)
    const names = within(screen.getByRole('list', { name: 'Tools' }))
      .getAllByRole('listitem')
      .map((item) => item.querySelector('span:last-child')?.textContent)
    expect(names).toEqual(['Claude Code', 'Codex', 'Cursor', 'Antigravity', 'GitHub Copilot', 'Lovable'])
  })

  it('links Antigravity to Google and GitHub to Copilot', () => {
    render(<ToolLogos label="Tools" />)
    expect(screen.getByRole('link', { name: /Antigravity/ })).toHaveAttribute('href', 'https://antigravity.google/')
    expect(screen.getByRole('link', { name: /GitHub Copilot/ })).toHaveAttribute('href', 'https://github.com/features/copilot')
    expect(screen.queryByText('AntiGravity')).not.toBeInTheDocument()
    expect(screen.queryByText('GitHub')).not.toBeInTheDocument()
  })

  it('keeps the other tools in the full row', () => {
    render(<ToolLogos label="Tools" />)
    const names = within(screen.getByRole('list', { name: 'Tools' }))
      .getAllByRole('listitem')
      .map((item) => item.textContent)
    for (const kept of ['Obsidian', 'Wispr Flow', 'Granola']) expect(names).toContain(kept)
  })

  it('respects the limit', () => {
    render(<ToolLogos label="Tools" limit={3} />)
    expect(within(screen.getByRole('list', { name: 'Tools' })).getAllByRole('listitem')).toHaveLength(3)
  })
})

describe('lovable content', () => {
  it('ties every claim to a public lovable.dev URL', () => {
    for (const claim of [...lovable.pillars, ...lovable.controls]) {
      expect(claim.sourceUrl).toMatch(/^https:\/\/(docs\.)?lovable\.dev\//)
    }
    expect(lovable.stat.sourceUrl).toMatch(/^https:\/\/lovable\.dev\//)
  })
})
