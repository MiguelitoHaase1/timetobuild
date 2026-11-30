export type TeamOsCadence = 'week' | 'quarter' | 'always'
export type TeamOsIcon =
  | 'target'
  | 'retro'
  | 'chat'
  | 'calendar'
  | 'trend'
  | 'heart'
  | 'checklist'
  | 'team'
  | 'presentation'

export interface TeamOsProduct {
  number: string
  title: string
  description: string
  icon: TeamOsIcon
  cadence: TeamOsCadence
}

export interface TeamOsRow {
  label: string
  icon: 'compass' | 'cap' | 'person'
  products: readonly TeamOsProduct[]
}

export const teamOs = {
  eyebrow: 'Where we start',
  heading: 'How do we start with the CEO and other leaders?',
  introduction:
    "We start by building a 'Team OS'. It helps the CEO and the management team set direction, learn as a team and coach individuals.",
  closing:
    'We build each of the nine products with AI, tailored together with the executives. Each one lives in a concrete meeting or ritual, so it is part of how you work from week 1.',
  cadences: [
    { key: 'week', label: 'Every week' },
    { key: 'quarter', label: 'Every quarter' },
    { key: 'always', label: 'Always on' },
  ] as const,
  rows: [
    {
      label: 'Set direction',
      icon: 'compass',
      products: [
        { number: '01', title: 'Goal Setting', description: 'Monday stand-up: weekly goals, priorities and problems.', icon: 'target', cadence: 'week' },
        { number: '05', title: 'Team Calendar', description: 'Capacity map: set quarterly, fine-tuned continuously.', icon: 'calendar', cadence: 'quarter' },
        { number: '08', title: 'Decision Log', description: 'Every decision: owner, rationale, revisit date.', icon: 'checklist', cadence: 'always' },
      ],
    },
    {
      label: 'Learn as a team',
      icon: 'cap',
      products: [
        { number: '02', title: 'Retro', description: 'Friday zoom-out: one success, one learning, one gratitude.', icon: 'retro', cadence: 'week' },
        { number: '04', title: 'Performance Review', description: 'Quarterly goals, feedback and development in one place.', icon: 'trend', cadence: 'quarter' },
        { number: '07', title: 'Team Problem Solving', description: 'Amazon-style: read and comment silently first.', icon: 'team', cadence: 'always' },
      ],
    },
    {
      label: 'Coach individuals',
      icon: 'person',
      products: [
        { number: '03', title: '1 On 1', description: 'Weekly topics, a shared agenda and follow-up actions.', icon: 'chat', cadence: 'week' },
        { number: '06', title: '360', description: '360° feedback and an open Kudos wall that feeds the review.', icon: 'heart', cadence: 'quarter' },
        { number: '09', title: 'Presentation Framework', description: 'Share across the team. Easy to coach, easy to personalize.', icon: 'presentation', cadence: 'always' },
      ],
    },
  ] satisfies readonly TeamOsRow[],
}
