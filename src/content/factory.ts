/**
 * "The software factory" drawing, cut down to one idea: three zones, and Discovery is the neglected one.
 * It started as a port of Michael's full illustration (Claude artifact be398ff2). The detail went on purpose.
 */

export type FactoryIcon = 'intake' | 'spec' | 'build' | 'verify' | 'ship' | 'operate'
export type FactoryZoneKey = 'discovery' | 'delivery' | 'govern'

export interface FactoryStation {
  number: string
  name: string
  icon: FactoryIcon
}

export interface FactoryZone {
  key: FactoryZoneKey
  name: string
  stations: readonly FactoryStation[]
  /** Accessible name of the small info button that opens this zone's modal. */
  info?: string
}

/** How a piece of shipped software is run. Ordered 0–4 in the modal. */
export type OperateTier = 'sunset' | 'self' | 'supported' | 'governed' | 'it'

export interface OperateTierCopy {
  name: string
  /** One line: the kind of software that lands in this tier. */
  sub: string
  secure: string
  release: string
  support: string
}

interface FactoryOperate {
  title: string
  intro: string
  hint: string
  axisY: string
  axisX: string
  /** High to low, top to bottom. */
  levelsY: readonly [string, string, string]
  /** Low to high, left to right. */
  levelsX: readonly [string, string, string]
  labels: { secure: string; release: string; support: string }
  order: readonly OperateTier[]
  /** Rows run from high to low criticality, columns from low to high reach. */
  grid: readonly (readonly [OperateTier, OperateTier, OperateTier])[]
  tiers: Record<OperateTier, OperateTierCopy>
}

interface SoftwareFactory {
  title: string
  /** One sentence for screen readers. */
  label: string
  /** The zone the drawing is about. */
  emphasis: FactoryZoneKey
  /** The one line on the emphasised zone. */
  callout: string
  zones: readonly FactoryZone[]
  loop: string
  operate: FactoryOperate
}

export const softwareFactory: SoftwareFactory = {
  title: "The software factory",
  label:
    "The software factory: six stations in three zones, Discovery, Delivery and Govern, with Discovery marked as the most neglected part and a loop from production back to new work.",
  emphasis: "discovery",
  callout: "The most neglected part of the factory",

  zones: [
    {
      key: "discovery",
      name: "Discovery",
      info: "The nine discovery rituals",
      stations: [
        { number: "01", name: "Intake", icon: "intake" },
        { number: "02", name: "Spec", icon: "spec" },
      ],
    },
    {
      key: "delivery",
      name: "Delivery",
      stations: [
        { number: "03", name: "Build", icon: "build" },
        { number: "04", name: "Verify", icon: "verify" },
        { number: "05", name: "Ship", icon: "ship" },
      ],
    },
    {
      key: "govern",
      name: "Govern",
      info: "How governance works",
      stations: [{ number: "06", name: "Operate", icon: "operate" }],
    },
  ],

  loop: "Production becomes new work",

  operate: {
    title: "Not all software needs the same governance.",
    intro:
      "A software factory publishes a lot. How you run each piece depends on two things: how critical it is, and how many people it reaches. A tool for a few people can govern itself. Wider or more critical software gets support and governance. IT takes over the most critical software with the widest reach.",
    hint: "Pick a tier or a cell to see what it asks for.",
    axisY: "Mission criticality",
    axisX: "Reach",
    levelsY: ["High", "Medium", "Low"],
    levelsX: ["Low", "Medium", "High"],
    labels: { secure: "Secure", release: "Release", support: "Support" },
    order: ["sunset", "self", "supported", "governed", "it"],
    grid: [
      ["supported", "governed", "it"],
      ["self", "supported", "governed"],
      ["self", "self", "supported"],
    ],
    tiers: {
      sunset: {
        name: "Sunset / merge",
        sub: "Outdated, or a copy of something else",
        secure: "Revoke access and keys. A merged product takes the strictest rules of the two.",
        release: "Retire it, or fold it into the product that stays.",
        support: "The portfolio owner tells the users and moves them over.",
      },
      self: {
        name: "Self-govern",
        sub: "Personal or team use",
        secure: "Company sign-in, internal data, read-only connectors.",
        release: "The builder publishes.",
        support: "The builder, with AI fixes.",
      },
      supported: {
        name: "Supported",
        sub: "A department runs on it",
        secure: "Group access, confidential data, connectors approved by the data owner.",
        release: "The owner publishes after a checklist.",
        support: "An owner and a backup, with help from a central team.",
      },
      governed: {
        name: "Governed",
        sub: "Many teams or sensitive data",
        secure: "Roles, restricted data, write access to core systems.",
        release: "A named IT owner approves each release.",
        support: "A named IT owner and the service desk.",
      },
      it: {
        name: "IT takes over",
        sub: "The business depends on it",
        secure: "Only IT changes it. Test and live have separate keys.",
        release: "Full change control, with test and live environments.",
        support: "IT on call, with service levels.",
      },
    },
  },
}
