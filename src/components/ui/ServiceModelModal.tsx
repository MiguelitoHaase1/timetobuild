import type { ReactNode } from 'react'
import { PortalDialog } from './PortalDialog'
import { serviceModel as copy } from '@/content'
import type { ServiceRole } from '@/content'

const icons: Record<ServiceRole['key'], ReactNode> = {
  /** Compass: finds the direction. */
  strategist: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z" />
    </>
  ),
  /** Plug: connects things. */
  engineer: (
    <>
      <path d="M9 2v6M15 2v6" />
      <path d="M6 8h12v3a6 6 0 0 1-12 0z" />
      <path d="M12 17v5" />
    </>
  ),
}

interface ServiceModelModalProps {
  isOpen: boolean
  onClose: () => void
}

/** Deliverable 3: the two roles the client puts close to each of its customers. */
export function ServiceModelModal({ isOpen, onClose }: ServiceModelModalProps) {
  return (
    <PortalDialog isOpen={isOpen} onClose={onClose} title={copy.title} testId="service-model">
      <p className="mb-8 max-w-3xl text-[16px] leading-relaxed text-text-secondary sm:text-[17px]">{copy.intro}</p>

      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {copy.roles.map((role) => (
          <li
            key={role.key}
            data-testid="service-role"
            className="rounded-panel border border-border-light border-t-4 border-t-coral bg-white p-5 shadow-subtle sm:p-7"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-card bg-coral/10 text-coral">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
                {icons[role.key]}
              </svg>
            </span>
            <h3 className="mt-4 font-heading text-[22px] font-semibold leading-tight text-text-primary">{role.name}</h3>
            <p className="mt-1.5 text-[16px] font-medium leading-snug text-coral">{role.purpose}</p>
            <ul className="mt-4 space-y-2.5 border-t border-border-light pt-4">
              {role.does.map((line) => (
                <li key={line} className="flex gap-3 text-[15px] leading-snug text-text-primary">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  {line}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div data-testid="service-together" className="mt-4 rounded-panel bg-text-primary px-5 py-5 text-center md:mt-6 md:px-8">
        <p className="font-heading text-[19px] font-semibold leading-snug text-white md:text-[22px]">{copy.together}</p>
        <p className="mt-1.5 text-[14px] leading-snug text-white/70">{copy.note}</p>
      </div>
    </PortalDialog>
  )
}
