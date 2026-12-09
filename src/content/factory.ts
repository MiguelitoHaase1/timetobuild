/**
 * "The software factory" drawing. Same words as Michael's original illustration
 * (Claude artifact be398ff2, project/Main.dc.html), so the site and his other material match.
 */

export type FactoryIcon = 'intake' | 'spec' | 'build' | 'verify' | 'ship' | 'operate'
export type FactoryPhase = 'discovery' | 'delivery'

export interface FactoryStation {
  number: string
  name: string
  icon: FactoryIcon
  line: string
  /** The Claude Code parts that do the work at this station, one per row. */
  parts: readonly string[]
  /** The band the station sits under. Operate sits under neither. */
  phase?: FactoryPhase
  /** A gate after this station: work stops here until the gate passes. */
  gate?: string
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
  /** The link-chip on the Operate station that opens the modal. */
  trigger: string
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
  lede: string
  /** One sentence for screen readers. */
  label: string
  legend: { station: string; gate: string; part: string }
  controlRoom: { name: string; line: string; chips: readonly string[] }
  phases: Record<FactoryPhase, { name: string; line: string }>
  stations: readonly FactoryStation[]
  loop: string
  foundations: readonly { name: string; line: string }[]
  leversHeading: string
  levers: readonly { name: string; line: string; watch: string }[]
  operate: FactoryOperate
}

export const softwareFactory: SoftwareFactory = {
  title: "The software factory",
  lede: "An AI coding tool with skills and hooks is one workstation. The factory is the system around it: a line with gates, a control room, a memory and a foundation of trust.",
  label: "The software factory: six stations from Intake to Operate under a control room, with three gates, a loop back from production to new work orders, three foundations and six levers.",
  legend: { station: "Station", gate: "Gate or lever", part: "Claude Code part" },

  controlRoom: {
    name: "Control room",
    line: "Turns one agent into a fleet",
    chips: ["Work queue", "Dispatcher", "Parallel sandboxes", "WIP limit", "Token budget"],
  },

  phases: {
    discovery: { name: "Discovery", line: "Decide what is worth building" },
    delivery: { name: "Delivery", line: "Build it right, ship it safely" },
  },

  stations: [
    {
      number: "01",
      name: "Intake",
      icon: "intake",
      line: "Customer signal becomes scoped work orders.",
      parts: ["MCP connectors", "/discover skill"],
      phase: "discovery",
    },
    {
      number: "02",
      name: "Spec",
      icon: "spec",
      line: "A contract, with acceptance tests written before code.",
      parts: ["write-spec skill", "plan mode"],
      phase: "discovery",
      gate: "GATE: a person approves the spec",
    },
    {
      number: "03",
      name: "Build",
      icon: "build",
      line: "Many agents in parallel, each in its own isolated copy.",
      parts: ["subagents · worktrees", "claude -p / Agent SDK"],
      phase: "delivery",
    },
    {
      number: "04",
      name: "Verify",
      icon: "verify",
      line: "Tests, evals and a reviewer that never saw the build.",
      parts: ["Stop hook · evals", "reviewer subagent"],
      phase: "delivery",
      gate: "GATE: cannot be skipped",
    },
    {
      number: "05",
      name: "Ship",
      icon: "ship",
      line: "Small releases that can be undone.",
      parts: ["CI action · previews", "feature flags"],
      phase: "delivery",
      gate: "GATE: a person, by risk tier",
    },
    {
      number: "06",
      name: "Operate",
      icon: "operate",
      line: "Errors and usage are read by agents, not just dashboards.",
      parts: ["error MCP", "scheduled triage"],
    },
  ],

  loop: "The loop: production becomes new work orders",

  foundations: [
    { name: "Factory memory", line: "CLAUDE.md, skills, agent roles, specs and eval sets. Versioned, shipped as a plugin to every repo." },
    { name: "Governance", line: "Org-wide permissions, PreToolUse policy hooks, risk tiers, an audit trail of every session." },
    { name: "Instruments", line: "Lead time, rework, human minutes and cost per change, share of specs that hit their goal." },
  ],

  leversHeading: "Six levers that make it fly",
  levers: [
    { name: "1 Demand quality", line: "Feed the line real customer evidence, not ideas.", watch: "Watch: briefs accepted" },
    { name: "2 Spec as contract", line: "If done is testable, agents can run unattended.", watch: "Watch: specs built unchanged" },
    { name: "3 Parallelism", line: "Raise WIP until human review is the bottleneck.", watch: "Watch: changes merged per day" },
    { name: "4 Independent gates", line: "No agent grades its own work.", watch: "Watch: first-pass rate" },
    { name: "5 Compounding memory", line: "Every miss becomes a rule, a skill or an eval.", watch: "Watch: rework falling" },
    { name: "6 Product ownership", line: "The factory has an owner, a roadmap and outcome goals.", watch: "Watch: specs that hit their goal" },
  ],

  operate: {
    trigger: "Depends on the software",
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
