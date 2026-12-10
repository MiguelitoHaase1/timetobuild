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
  | 'improve'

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
    'Without product thinking on top, a software factory turns into a feature factory. Rituals stop that. The product team has three jobs: understand customers, decide what to build and improve the factory. All of this is facilitated by AI, and largely done asynchronously via interactive docs.',
  closing:
    'I co-design all nine with your team. Each one lives in a real meeting, so it is part of how the team works from week 1.',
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
        { number: '02', title: 'Opportunity Map', description: 'The customer problems worth solving, ranked and refreshed each quarter.', icon: 'presentation', cadence: 'quarter' },
        { number: '03', title: 'Customer Health', description: 'Who builds, who stalls and who needs help. Always visible.', icon: 'heart', cadence: 'always' },
      ],
    },
    {
      label: 'Decide what to build',
      icon: 'compass',
      products: [
        { number: '04', title: 'Weekly Priorities', description: 'Monday: the problems to solve this week, not the features to ship.', icon: 'calendar', cadence: 'week' },
        { number: '05', title: 'Outcome Goals', description: 'Quarterly goals set as customer outcomes, not feature lists.', icon: 'target', cadence: 'quarter' },
        { number: '06', title: 'Decision Log', description: 'Every decision: owner, reason, revisit date.', icon: 'checklist', cadence: 'always' },
      ],
    },
    {
      label: 'Improve the factory',
      icon: 'cap',
      products: [
        { number: '07', title: 'Factory Retro', description: 'Friday: what the factory got wrong this week, and one fix.', icon: 'retro', cadence: 'week' },
        { number: '08', title: 'Factory Review', description: 'Which customer builds worked, which failed, and why.', icon: 'team', cadence: 'quarter' },
        { number: '09', title: 'Continuous improvement', description: 'Based on all the context above, AI ships variants behind flags, runs evals and watches results. Then it helps the team decide: double down, pivot or roll back?', icon: 'improve', cadence: 'always' },
      ],
    },
  ] satisfies readonly TeamOsRow[],
}
