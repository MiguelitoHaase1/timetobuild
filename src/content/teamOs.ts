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
  eyebrow: 'The discovery model',
  heading: 'How do you avoid shipping more features, faster, that nobody needed?',
  introduction:
    'Without product thinking on top, a software factory turns into a feature factory. Rituals stop that. The product team has three jobs: understand customers, decide what to build and improve the factory.',
  closing:
    'We co-design all nine with your team. Each one lives in a real meeting, so it is part of how the team works from week 1.',
  /** The scroll story: the three roles first, then one rhythm at a time. */
  steps: [
    { label: 'Three jobs', caption: 'The product team has three jobs.' },
    { label: 'Every week', caption: 'Three rituals run every week.' },
    { label: 'Every quarter', caption: 'Three more come round every quarter.' },
    { label: 'Always on', caption: 'And three are always on.' },
  ] as const,
  cadences: [
    { key: 'week', label: 'Every week' },
    { key: 'quarter', label: 'Every quarter' },
    { key: 'always', label: 'Always on' },
  ] as const,
  rows: [
    {
      label: 'Understand customers',
      icon: 'person',
      products: [
        { number: '01', title: 'Customer Interviews', description: 'Talk to customers every week. Hear the problem before the feature request.', icon: 'chat', cadence: 'week' },
        { number: '05', title: 'Opportunity Map', description: 'The customer problems worth solving, ranked and refreshed each quarter.', icon: 'presentation', cadence: 'quarter' },
        { number: '08', title: 'Build Signals', description: "What customers' agents build on you, and where they get stuck.", icon: 'trend', cadence: 'always' },
      ],
    },
    {
      label: 'Decide what to build',
      icon: 'compass',
      products: [
        { number: '02', title: 'Weekly Priorities', description: 'Monday: the problems we solve this week, not the features we ship.', icon: 'calendar', cadence: 'week' },
        { number: '04', title: 'Outcome Goals', description: 'Quarterly goals set as customer outcomes, not feature lists.', icon: 'target', cadence: 'quarter' },
        { number: '07', title: 'Decision Log', description: 'Every decision: owner, reason, revisit date.', icon: 'checklist', cadence: 'always' },
      ],
    },
    {
      label: 'Improve the factory',
      icon: 'cap',
      products: [
        { number: '03', title: 'Factory Retro', description: 'Friday: what the factory got wrong this week, and one fix.', icon: 'retro', cadence: 'week' },
        { number: '06', title: 'Factory Review', description: 'Which customer builds worked, which failed, and why.', icon: 'team', cadence: 'quarter' },
        { number: '09', title: 'Customer Health', description: 'Who builds, who stalls and who needs help. Always visible.', icon: 'heart', cadence: 'always' },
      ],
    },
  ] satisfies readonly TeamOsRow[],
}

/** How far the pinned story has come: 0 = the three roles, then one more rhythm per step. */
export function stepForProgress(progress: number): number {
  if (progress < 0.04) return 0
  if (progress < 0.36) return 1
  if (progress < 0.68) return 2
  return 3
}
