/**
 * The detailed "software factory" drawing: same words as Michael's original illustration
 * (Claude artifact be398ff2, project/Main.dc.html). The page shows the simplified drawing
 * (factory.ts) by default; this one opens from it in a modal.
 */
import type { FactoryIcon } from './factory'

export type FactoryPhase = 'discovery' | 'delivery'

export interface DetailedStation {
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

interface FactoryDetailed {
  /** Also the title of the modal. */
  title: string
  /** The button on the simplified drawing that opens this one. */
  trigger: string
  /** Accessible name of the small info button on the Operate station. */
  operateInfo: string
  lede: string
  /** One sentence for screen readers. */
  label: string
  legend: { station: string; gate: string; part: string }
  controlRoom: { name: string; line: string; chips: readonly string[] }
  phases: Record<FactoryPhase, { name: string; line: string }>
  stations: readonly DetailedStation[]
  loop: string
  foundations: readonly { name: string; line: string }[]
  leversHeading: string
  levers: readonly { name: string; line: string; watch: string }[]
}

export const factoryDetailed: FactoryDetailed = {
  title: "The software factory",
  trigger: "How software factories are built",
  operateInfo: "How governance works",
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
}
