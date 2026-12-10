import { describe, it, expect, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { render, screen, within } from '@/test/test-utils'
import { TeamModal } from './TeamModal'

const renderOpen = () => render(<TeamModal isOpen={true} onClose={vi.fn()} />)

const cardFor = (name: string) => screen.getByRole('heading', { level: 3, name }).parentElement as HTMLElement

describe('TeamModal', () => {
  it('renders nothing when closed', () => {
    render(<TeamModal isOpen={false} onClose={vi.fn()} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('lists Michael and the tools he works with, in order', () => {
    renderOpen()
    const names = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
    expect(names).toEqual([
      'Michael Haase',
      'Claude Code',
      'Codex',
      'Lovable',
      'ElevenLabs',
      'Granola',
      'Wispr Flow',
      'Open Position',
    ])
  })

  it('keeps Michael as the one human, with his photo and LinkedIn', () => {
    renderOpen()
    const card = cardFor('Michael Haase')
    expect(within(card).getByText('Founder. The one human.')).toBeInTheDocument()
    expect(within(card).getByAltText('Michael Haase')).toHaveAttribute('src', '/michael-haase-pink.jpg')
    expect(screen.getAllByRole('link', { name: /LinkedIn profile/i })).toHaveLength(1)
  })

  it('keeps his career, but not the old Lovable title', () => {
    renderOpen()
    const card = cardFor('Michael Haase')
    expect(card).toHaveTextContent(/Plant Jammer/)
    expect(card).toHaveTextContent('Before this I was the founding GTM lead for Lovable in Denmark.')
    expect(card).not.toHaveTextContent(/Country Head/i)
  })

  it.each([
    ['Claude Code', 'Builder & Reviewer', '/logos/claude-code.png'],
    ['Codex', 'Second Coding Agent', '/logos/openai.png'],
    ['Lovable', 'App & Front-End Builder', '/logos/lovable-icon.svg'],
    ['ElevenLabs', 'Voice & Narration', '/logos/elevenlabs-symbol.svg'],
    ['Granola', 'Meeting Notes', '/logos/granola.svg'],
    ['Wispr Flow', 'Dictation', '/logos/wispr-flow.svg'],
  ])('shows %s as "%s" with its logo, uncropped', (name, role, logo) => {
    renderOpen()
    const card = cardFor(name)
    expect(within(card).getByText(role)).toBeInTheDocument()
    const img = within(card).getByAltText(`${name} logo`)
    expect(img).toHaveAttribute('src', logo)
    expect(img).toHaveClass('object-contain')
    expect(img.parentElement).toHaveClass('bg-white', 'rounded-full')
  })

  it('has one Claude teammate, not four personas', () => {
    renderOpen()
    for (const persona of ['Claus', 'Claudio', 'Claudia', 'Claudieta']) {
      expect(screen.queryByRole('heading', { name: persona })).not.toBeInTheDocument()
    }
  })

  it('makes no "trained on millions" claims', () => {
    renderOpen()
    expect(screen.queryByText(/trained on/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/millions/i)).not.toBeInTheDocument()
  })

  it('introduces the team in the first person: Michael and his agents', () => {
    renderOpen()
    expect(screen.getByText(/team is\s+me and the AI agents I work with every day/i)).toBeInTheDocument()
    expect(cardFor('Michael Haase')).toHaveTextContent('I built Time To Build and I run it.')
    expect(screen.getByRole('dialog')).not.toHaveTextContent(/\b(We|we|our|Our)\b/)
    expect(screen.queryByText(/professional disguises/i)).not.toBeInTheDocument()
  })

  it('keeps the open position tool-neutral, with the contact email', () => {
    renderOpen()
    const card = cardFor('Open Position')
    expect(within(card).getByText('AI Builder')).toBeInTheDocument()
    expect(within(card).getByText(/michael@timetobuild\.ai/)).toBeInTheDocument()
    expect(within(card).queryByText(/Claude/)).not.toBeInTheDocument()
  })

  it('calls onClose from the Close button', async () => {
    const onClose = vi.fn()
    render(<TeamModal isOpen={true} onClose={onClose} />)
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
