import { PortalDialog } from './PortalDialog'
import { Eyebrow } from './Eyebrow'
import { TeamOsGrid } from './TeamOsGrid'
import { teamOs } from '@/content'

interface DiscoveryModalProps {
  isOpen: boolean
  onClose: () => void
}

/** The nine discovery rituals. Opens from deliverable 1 in the Approach section. */
export function DiscoveryModal({ isOpen, onClose }: DiscoveryModalProps) {
  return (
    <PortalDialog isOpen={isOpen} onClose={onClose} title={teamOs.heading} testId="discovery">
      <Eyebrow className="mb-3">{teamOs.eyebrow}</Eyebrow>
      <p className="mb-8 max-w-3xl text-[18px] leading-relaxed text-text-secondary sm:text-[19px]">{teamOs.introduction}</p>
      <TeamOsGrid />
      <p className="mt-8 max-w-3xl text-[18px] leading-relaxed text-text-primary sm:text-[19px]">{teamOs.closing}</p>
    </PortalDialog>
  )
}
