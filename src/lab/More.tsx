import type { ReactNode } from 'react'
import { INK, SHEET, YELLOW } from '@/components/ui/drawingColours'
import { projects } from '@/content'
import { useAnalytics } from '@/hooks'

const ink = { fill: 'none', stroke: INK, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** The two small drawings beside the links, like the page's other drawings: thin ink strokes, yellow for things. */
const Drawing = ({ children }: { children: ReactNode }) => (
  <svg aria-hidden="true" viewBox="0 0 48 36" width="40" height="30" {...ink}>{children}</svg>
)

/** A microphone on its stand. */
export const PodcastDrawing = () => (
  <Drawing>
    <rect x="19" y="3" width="10" height="17" rx="5" fill={YELLOW} />
    <path d="M13.500 15.500a10.500 10.500 0 0 0 21 0M24 26v6M17.500 32.500h13" />
  </Drawing>
)

/** Three sheets, each a different kind: one written, one with a chart, one with a grid. */
const ProjectsDrawing = () => (
  <Drawing>
    <rect x="4" y="9" width="14" height="20" fill={SHEET} />
    <path d="M7.500 15h7M7.500 19h7M7.500 23h4" />
    <rect x="17" y="5" width="14" height="20" fill={YELLOW} />
    <path d="M21 20.500v-4M24 20.500v-9M27 20.500v-6" />
    <rect x="30" y="11" width="14" height="20" fill={SHEET} />
    <path d="M30 21h14M37 11v20" />
  </Drawing>
)

/**
 * The links under the footer, as a pair (Michael, 14 Dec 2026). Each has a small drawing, so it is seen, and stays quieter than the booking button.
 * The podcast link comes from lab/Podcast.tsx and is only there on a phone, after the reader closed the box. The projects link is always there.
 * While the box is open the pair stands above the empty room, so it scrolls clear of the box.
 */
export function More({ children }: { children?: ReactNode }) {
  const { trackEvent, EVENTS } = useAnalytics()
  return (
    <nav className="ln-more" data-testid="more-links" aria-label="More">
      {children}
      <a href={projects.href} onClick={() => trackEvent(EVENTS.PROJECTS_LINK_CLICK, { location: 'under_footer' })} data-testid="projects-link" className="ln-more__link">
        <ProjectsDrawing />
        <span>{projects.link}</span>
      </a>
    </nav>
  )
}
