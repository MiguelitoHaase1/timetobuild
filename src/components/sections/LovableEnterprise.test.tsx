import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { LovableEnterprise } from './LovableEnterprise'
import { lovable } from '@/content'

describe('LovableEnterprise', () => {
  it('renders the section heading', () => {
    render(<LovableEnterprise />)
    expect(screen.getByRole('heading', { level: 2, name: /Lovable at the enterprise/i })).toBeInTheDocument()
  })

  it('shows the official Lovable logo and links it to lovable.dev', () => {
    render(<LovableEnterprise />)
    const logo = screen.getByAltText('Lovable logo')
    expect(logo).toHaveAttribute('src', '/logos/lovable-logo.svg')
    expect(logo.closest('a')).toHaveAttribute('href', 'https://lovable.dev')
  })

  it('covers building, speed and control', () => {
    render(<LovableEnterprise />)
    expect(screen.getByRole('heading', { level: 3, name: /Everyone builds/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: /Idea to software, fast/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: /IT stays in control/i })).toBeInTheDocument()
  })

  it('lists the governance controls a security team asks about', () => {
    render(<LovableEnterprise />)
    expect(screen.getByText(/Single sign-on with SAML or OIDC/i)).toBeInTheDocument()
    expect(screen.getByText(/does not train models on Business and Enterprise data/i)).toBeInTheDocument()
    expect(screen.getByText(/SOC 2 Type II, ISO 27001/i)).toBeInTheDocument()
  })

  it('links every source to a public Lovable page', () => {
    render(<LovableEnterprise />)
    for (const source of lovable.sources) {
      for (const link of screen.getAllByRole('link', { name: source.label })) {
        expect(link).toHaveAttribute('href', source.url)
      }
    }
  })

  it('labels the mock app as an illustration, not a Lovable screenshot', () => {
    render(<LovableEnterprise />)
    expect(screen.getByText(/Not a Lovable screenshot/i)).toBeInTheDocument()
  })

  it('bridges to how Time To Build rolls it out', () => {
    render(<LovableEnterprise />)
    expect(screen.getByRole('link', { name: /See how we roll it out/i })).toHaveAttribute('href', '#approach')
  })
})

describe('lovable content', () => {
  const claims = [...lovable.pillars, ...lovable.controls]

  it('ties every claim to a public lovable.dev URL', () => {
    for (const claim of claims) {
      expect(claim.sourceUrl).toMatch(/^https:\/\/(docs\.)?lovable\.dev\//)
    }
    expect(lovable.stat.sourceUrl).toMatch(/^https:\/\/lovable\.dev\//)
  })
})
