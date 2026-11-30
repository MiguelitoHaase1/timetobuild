import { lovable } from '@/content'

interface Tool {
  name: string
  url: string
  logo?: string
}

/** Lovable comes first: it is the tool we lead with. Logos are the vendors' own files. */
const tools: Tool[] = [
  { name: lovable.name, url: lovable.url, logo: lovable.icon },
  { name: 'Claude Code', url: 'https://claude.ai/code', logo: '/logos/claude-code.png' },
  { name: 'Codex', url: 'https://openai.com/index/openai-codex/', logo: '/logos/openai.png' },
  { name: 'Cursor', url: 'https://www.cursor.com/', logo: '/logos/cursor.png' },
  { name: 'Obsidian', url: 'https://obsidian.md/', logo: '/logos/obsidian.png' },
  { name: 'Wispr Flow', url: 'https://www.wisprflow.com/', logo: '/logos/wispr-flow.svg' },
  { name: 'Granola', url: 'https://www.granola.so/' },
  { name: 'GitHub', url: 'https://github.com/', logo: '/logos/github.png' },
  { name: 'AntiGravity', url: 'https://www.antigravity.com/', logo: '/logos/antigravity.png' },
  { name: 'Kapa', url: 'https://www.kapa.ai/' },
  { name: 'Amp', url: 'https://www.withamp.com/' },
  { name: 'OpenCode', url: 'https://opencode.dev/' },
]

interface ToolLogosProps {
  label: string
  /** Show only the first N tools. */
  limit?: number
  className?: string
}

export function ToolLogos({ label, limit, className = '' }: ToolLogosProps) {
  const shown = limit ? tools.slice(0, limit) : tools

  return (
    <div className={className}>
      <p className="text-[12px] font-semibold text-text-muted uppercase tracking-[0.18em] mb-4 text-center">
        {label}
      </p>

      <ul className="flex flex-wrap justify-center gap-2.5" aria-label={label}>
        {shown.map((tool, index) => {
          const featured = index === 0
          return (
            <li key={tool.name}>
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-2 rounded-full border bg-white px-4 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-coral hover:shadow-subtle ${
                  featured ? 'border-coral/50 shadow-subtle' : 'border-border-light'
                }`}
              >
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
                <span
                  className={`whitespace-nowrap text-[13px] font-medium transition-colors group-hover:text-coral ${
                    featured ? 'text-text-primary' : 'text-text-secondary'
                  }`}
                >
                  {tool.name}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
