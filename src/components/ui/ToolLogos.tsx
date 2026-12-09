import { useState } from 'react'
import { createPortal } from 'react-dom'
import { lovable } from '@/content'
import { useAnalytics } from '@/hooks'
import { LovableModal } from './LovableModal'

interface Tool {
  name: string
  url: string
  logo?: string
}

/**
 * Logos are the vendors' own files. Lovable is one tool among the others.
 * The first six are the coding tools a factory is built on: the hero shows only those.
 */
const tools: Tool[] = [
  { name: 'Claude Code', url: 'https://claude.ai/code', logo: '/logos/claude-code.png' },
  { name: 'Codex', url: 'https://openai.com/index/openai-codex/', logo: '/logos/openai.png' },
  { name: 'Cursor', url: 'https://www.cursor.com/', logo: '/logos/cursor.png' },
  // No logo for Antigravity: the file we had was Google's "G", not the Antigravity mark. It gets the letter fallback.
  { name: 'Antigravity', url: 'https://antigravity.google/' },
  { name: 'GitHub Copilot', url: 'https://github.com/features/copilot', logo: '/logos/github.png' },
  { name: lovable.name, url: lovable.url, logo: lovable.icon },
  { name: 'Obsidian', url: 'https://obsidian.md/', logo: '/logos/obsidian.png' },
  { name: 'Wispr Flow', url: 'https://www.wisprflow.com/', logo: '/logos/wispr-flow.svg' },
  { name: 'Granola', url: 'https://www.granola.ai/', logo: '/logos/granola.svg' },
]

const chipClass =
  'group flex cursor-pointer items-center gap-2 rounded-full border border-border-light bg-white px-4 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-coral hover:shadow-subtle'

function ToolChipContent({ tool }: { tool: Tool }) {
  return (
    <>
      {tool.logo ? (
        <img src={tool.logo} alt={`${tool.name} logo`} className="h-5 w-5 object-contain" loading="lazy" />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-5 w-5 items-center justify-center rounded bg-coral/10 text-xs font-bold text-coral"
        >
          {tool.name.charAt(0)}
        </span>
      )}
      <span className="whitespace-nowrap text-[13px] font-medium text-text-secondary transition-colors group-hover:text-coral">
        {tool.name}
      </span>
    </>
  )
}

interface ToolLogosProps {
  label: string
  /** Show only the first N tools. */
  limit?: number
  className?: string
}

export function ToolLogos({ label, limit, className = '' }: ToolLogosProps) {
  const [isLovableOpen, setIsLovableOpen] = useState(false)
  const { trackEvent, EVENTS } = useAnalytics()
  const shown = limit ? tools.slice(0, limit) : tools

  return (
    <div className={className}>
      <p className="text-[12px] font-semibold text-text-muted uppercase tracking-[0.18em] mb-4 text-center">
        {label}
      </p>

      <ul className="flex flex-wrap justify-center gap-2.5" aria-label={label}>
        {shown.map((tool) => (
          <li key={tool.name}>
            {tool.name === lovable.name ? (
              // The Lovable chip opens our write-up instead of leaving the site.
              <button
                type="button"
                className={chipClass}
                aria-haspopup="dialog"
                aria-label="Lovable: read how it works at the enterprise"
                onClick={() => {
                  trackEvent(EVENTS.DEMO_MODAL_OPEN, { capability: 'lovable' })
                  setIsLovableOpen(true)
                }}
              >
                <ToolChipContent tool={tool} />
              </button>
            ) : (
              <a href={tool.url} target="_blank" rel="noopener noreferrer" className={chipClass}>
                <ToolChipContent tool={tool} />
              </a>
            )}
          </li>
        ))}
      </ul>

      {/* Portal to <body>: the tool row sits inside animated (transformed) wrappers, which would trap a fixed overlay. */}
      {createPortal(
        <LovableModal isOpen={isLovableOpen} onClose={() => setIsLovableOpen(false)} />,
        document.body
      )}
    </div>
  )
}
