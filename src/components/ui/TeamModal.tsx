import { Modal } from './Modal'
import { contact } from '@/content'
import { useAnalytics } from '@/hooks'

interface TeamModalProps {
  isOpen: boolean
  onClose: () => void
}

interface TeamMember {
  name: string
  role: string
  description: string
  isHuman: boolean
  /** A photo fills the avatar circle. */
  image?: string
  /** A vendor logo sits inside the circle, on white, uncropped. */
  logo?: string
  /** For logo files that already carry their own white space. */
  logoTight?: boolean
  isOpen?: boolean
}

const teamMembers: TeamMember[] = [
  {
    name: 'Michael Haase',
    role: 'Founder. The one human.',
    description: 'I built Time To Build and I run it. Before this I was the founding GTM lead for Lovable in Denmark. Earlier I was VP of Product Management & Design at Jabra, Senior Director of Product at Novo Nordisk, founder and CEO of Plant Jammer, and a management consultant at McKinsey. My thesis: software for one, by one.',
    isHuman: true,
    image: '/michael-haase-pink.jpg',
  },
  {
    name: 'Claude Code',
    role: 'Builder & Reviewer',
    description: 'Writes and reviews the code. Runs the systems behind Time To Build. Drafts the documents, decks and spreadsheets too.',
    isHuman: false,
    logo: '/logos/claude-code.png',
  },
  {
    name: 'Codex',
    role: 'Second Coding Agent',
    description: 'Works from the same instructions as Claude. Reviews its work and builds alongside it.',
    isHuman: false,
    logo: '/logos/openai.png',
  },
  {
    name: 'Lovable',
    role: 'App & Front-End Builder',
    description: 'Builds the apps and front ends people click on.',
    isHuman: false,
    logo: '/logos/lovable-icon.svg',
  },
  {
    name: 'ElevenLabs',
    role: 'Voice & Narration',
    description: 'Voices and narrates the videos.',
    isHuman: false,
    logo: '/logos/elevenlabs-symbol.svg',
    logoTight: true,
  },
  {
    name: 'Granola',
    role: 'Meeting Notes',
    description: 'Takes the notes in every meeting.',
    isHuman: false,
    logo: '/logos/granola.svg',
  },
  {
    name: 'Wispr Flow',
    role: 'Dictation',
    description: 'Turns speech into text, so I talk instead of type.',
    isHuman: false,
    logo: '/logos/wispr-flow.svg',
  },
  {
    name: 'Open Position',
    role: 'AI Builder',
    description: `Interested in joining this journey? If you build with AI tools every day and want to help organizations change how they work, reach out to ${contact.email}`,
    isHuman: false,
    isOpen: true,
  },
]

export function TeamModal({ isOpen, onClose }: TeamModalProps) {
  const { trackEvent, EVENTS } = useAnalytics()

  const handleClose = () => {
    trackEvent(EVENTS.TEAM_MODAL_CLOSE)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Meet the Team">
      <div className="py-4">
        {/* Humorous disclaimer */}
        <div className="mb-8">
          <p className="text-small text-text-muted italic text-center max-w-2xl mx-auto">
            I believe in the 'AI empowered employee', and I eat my own dog food. So the "Time To Build" team is
            me and the AI agents I work with every day. It is the same setup I help your people get.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`panel ${member.isOpen ? 'border-2 border-dashed border-coral' : 'bg-white border border-border-light'}`}
            >
              {/* Avatar */}
              <div className="mb-4 flex justify-center">
                {member.isOpen ? (
                  <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl bg-cream-panel border-2 border-dashed border-coral">
                    ❓
                  </div>
                ) : member.logo ? (
                  <div
                    className={`w-20 h-20 rounded-full bg-white border border-border-light flex items-center justify-center ${
                      member.logoTight ? 'p-1' : 'p-4'
                    }`}
                  >
                    <img
                      src={member.logo}
                      alt={`${member.name} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-semibold bg-cream-panel text-text-secondary">
                    {member.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                  </div>
                )}
              </div>

              <h3 className="text-lg font-heading font-semibold text-text-primary text-center mb-1">
                {member.name}
              </h3>
              <p className="text-small font-semibold text-coral text-center mb-3">
                {member.role}
              </p>
              <p className="text-small text-text-secondary text-center leading-relaxed">
                {member.description}
              </p>

              {/* LinkedIn link for Michael */}
              {member.isHuman && (
                <div className="mt-3 flex justify-center">
                  <a
                    href="https://www.linkedin.com/in/%F0%9F%8C%B1-michael-haase-5722b46/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-coral hover:text-text-primary transition-colors"
                    aria-label="LinkedIn profile"
                    onClick={() =>
                      trackEvent(EVENTS.TEAM_CLICK_LINKEDIN, {
                        team_member: member.name,
                        linkedin_url: 'https://www.linkedin.com/in/%F0%9F%8C%B1-michael-haase-5722b46/',
                      })
                    }
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  )
}
