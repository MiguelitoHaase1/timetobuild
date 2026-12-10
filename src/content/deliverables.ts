/**
 * What opens behind deliverables 2 and 3 in the Approach section.
 * Deliverable 1 opens the nine rituals in teamOs.ts.
 */

export type TeamRingKey = "factory" | "customers"

export interface TeamRole {
  key: string
  /** Two or three letters for the disc. */
  initials: string
  /** Plural on purpose: a role, not one person. */
  name: string
  /** What the role owns, in a few words. */
  owns: string
  /** One line of detail, shown when the role is picked. */
  detail: string
}

export interface TeamRing {
  key: TeamRingKey
  name: string
  line: string
  roles: readonly TeamRole[]
}

export interface StackTool {
  name: string
  logo: string
}

export const teamConstellation = {
  title: "The team that runs the factory",
  intro:
    "Your factory needs a full product team. Everyone on it builds, with their own agents. Everyone treats the factory as a product that gets better with every customer.",
  /** What the roles stand around. */
  centre: { name: "The factory, as a product", line: "Better with every customer" },
  hint: "Pick a role to see what it owns.",
  ownsLabel: "Owns",
  /** Every role carries it: nobody only writes tickets. */
  badge: "Builder, with agents",
  /** The faint outer layer of the drawing. */
  agents: "And their agents",
  rings: [
    {
      key: "factory",
      name: "Runs the factory",
      line: "The core team. It builds the factory and keeps improving it.",
      roles: [
        {
          key: "pm",
          initials: "PM",
          name: "Product managers",
          owns: "The problem worth solving",
          detail: "They decide what the factory builds next, from what customers say and do.",
        },
        {
          key: "design",
          initials: "DES",
          name: "Designers",
          owns: "How it works for the customer",
          detail: "They prototype in the real product, so customers react to something they can use.",
        },
        {
          key: "eng",
          initials: "ENG",
          name: "Engineers",
          owns: "The factory line and what ships",
          detail: "They build the harness, the gates and the agents that do the work.",
        },
      ],
    },
    {
      key: "customers",
      name: "Sits with customers",
      line: "The forward-deployed team. It makes the factory pay off for each customer.",
      roles: [
        {
          key: "fds",
          initials: "FDS",
          name: "Forward-deployed strategists",
          owns: "The right thing to build, for each customer",
          detail: "They find each customer's real problem and agree what to build first.",
        },
        {
          key: "fde",
          initials: "FDE",
          name: "Forward-deployed engineers",
          owns: "The factory, working in each customer's world",
          detail: "They connect the factory to each customer's systems, data and agents.",
        },
      ],
    },
  ] satisfies readonly TeamRing[],
  /** Says it plainly: this is a full team, sized to the factory. */
  scale: "How many of each depends on your factory. I help you define the roles and build the team.",
  /** Under the hood: the tools the team builds with. They are the tools Michael runs his own work on. */
  toolchain: {
    eyebrow: "Under the hood",
    heading: "The tools your team builds with",
    lines: [
      "I train your people in the tools I run my own work on.",
      "Each person earns an AI driver's licence. Then I help them get the most out of AI in their daily work.",
    ],
    anyChain: "I work in any tool chain. These are the ones I use every day.",
    /** Logos are the vendors' own marks. Most are from Simple Icons, in public/logos/stack. */
    tools: [
      { name: "Claude Code", logo: "/logos/stack/claude.svg" },
      { name: "Codex", logo: "/logos/openai.png" },
      { name: "Cursor", logo: "/logos/stack/cursor.svg" },
      { name: "Lovable", logo: "/logos/lovable-icon.svg" },
      { name: "GitHub", logo: "/logos/stack/github.svg" },
      { name: "Vercel", logo: "/logos/stack/vercel.svg" },
      { name: "Supabase", logo: "/logos/stack/supabase.svg" },
      { name: "Figma", logo: "/logos/stack/figma.svg" },
      { name: "Obsidian", logo: "/logos/stack/obsidian.svg" },
      { name: "Granola", logo: "/logos/granola.svg" },
      { name: "Wispr Flow", logo: "/logos/stack/wispr-flow.svg" },
      { name: "ElevenLabs", logo: "/logos/stack/elevenlabs.svg" },
    ] satisfies readonly StackTool[],
  },
  /** Points at deliverable 3, so the two modals do not repeat each other. */
  serviceNote: "How the forward-deployed roles serve each customer is the service model, deliverable 3.",
} as const

export interface ServiceRole {
  key: "strategist" | "engineer"
  name: string
  purpose: string
  does: readonly string[]
}

export const serviceModel = {
  title: "The service model you can monetize",
  intro:
    "Software is close to free, so customers pay for tailoring. Your service model puts two roles close to each customer. I help you define them and build the team.",
  roles: [
    {
      key: "strategist",
      name: "Forward-deployed strategist",
      purpose: "Makes sure the right thing gets built.",
      does: [
        "Finds the customer's real problem.",
        "Coaches the customer's team on good discovery.",
        "Agrees with the customer what to build first.",
      ],
    },
    {
      key: "engineer",
      name: "Forward-deployed engineer",
      purpose: "Makes the factory work in the customer's world.",
      does: [
        "Sets up the pipes and integrations.",
        "Connects the factory to the customer's agents and data.",
        "Keeps it running as the customer builds.",
      ],
    },
  ] satisfies readonly ServiceRole[],
  together: "Together: tailored software for each customer, on top of your factory.",
  note: "Both are roles in your service model. Your people fill them.",
} as const
