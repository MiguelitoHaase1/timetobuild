/**
 * What opens behind deliverables 2 and 3 in the Approach section.
 * Deliverable 1 opens the nine rituals in teamOs.ts.
 */

export interface TeamPersona {
  /** Two or three letters for the avatar circle. */
  initials: string
  role: string
  /** What this persona owns, in a few words. */
  owns: string
}

export const teamConstellation = {
  title: "The team that runs the factory",
  intro:
    "You need product managers, UX designers and engineers. All of them work as builders. All of them treat the factory as a product they keep improving as they learn with customers.",
  /** What the three personas stand around. */
  centre: { name: "The factory, as a product", line: "Better with every customer" },
  ownsLabel: "Owns",
  /** Every persona carries it: nobody only writes tickets. */
  badge: "Builder",
  personas: [
    { initials: "PM", role: "Product manager", owns: "The problem worth solving" },
    { initials: "UX", role: "UX designer", owns: "How it works for the customer" },
    { initials: "ENG", role: "Engineer", owns: "The factory line and what ships" },
  ] satisfies readonly TeamPersona[],
  ritualsHeading: "What makes the team work",
  ritualsIntro: "Five of the nine rituals need the whole team in the room.",
  /** Numbers of the team-wide rituals in teamOs.ts. Titles and lines are read from there. */
  ritualNumbers: ["01", "02", "03", "04", "06"],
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
