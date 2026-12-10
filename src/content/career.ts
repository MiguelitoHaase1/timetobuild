/**
 * The hall of fame inside the "Why me" block: employers, schools and the tools in daily use.
 * Every fact is from Michael's CV: do not round, rename or add.
 * First person throughout. Lovable is in the past tense: he left in November 2026.
 */

export interface CareerEmployer {
  name: string
  logo: string
  /** Optical correction for the logo inside its plaque. 1 unless the mark reads small or large next to the others. */
  logoScale?: number
  /** Plaque colour behind the logo. White unless the mark needs its own. */
  tile?: string
  /** The most senior role held there. Earlier roles are left out on purpose. */
  role: string
  /** One line. Team size goes here, not in a number row. */
  line: string
}

export interface CareerSchool {
  school: string
  logo: string
  degree: string
  detail?: string
}

export interface StackTool {
  name: string
  logo: string
}

interface Career {
  employersLabel: string
  employers: CareerEmployer[]
  educationLabel: string
  education: CareerSchool[]
  awardsLabel: string
  awards: string[]
  stackLabel: string
  stack: StackTool[]
}

export const career: Career = {
  employersLabel: "Where I have worked",
  /** Most recent first. */
  employers: [
    {
      name: "Lovable",
      logo: "/logos/lovable-logo.svg",
      logoScale: 0.92,
      role: "Founding GTM lead, Denmark",
      line: "I opened the Danish market from zero.",
    },
    {
      name: "Jabra (GN)",
      logo: "/logos/career/jabra.svg",
      logoScale: 1.2,
      tile: "#FFD100",
      role: "VP, Product Management & Design",
      line: "40 people reported to me. Software for Jabra's headsets and video conferencing.",
    },
    {
      name: "Novo Nordisk",
      logo: "/logos/career/novo-nordisk.svg",
      logoScale: 1.3,
      role: "Senior Director, Product Management & Discovery",
      line: "18 people reported to me.",
    },
    {
      name: "Plant Jammer",
      logo: "/logos/career/plant-jammer.svg",
      role: "Founder & CEO",
      line: "My own VC-backed AI startup. 18 people reported to me. Raised €5M, 150,000 active users.",
    },
    {
      name: "Novozymes",
      logo: "/logos/career/novozymes.svg",
      role: "Senior Business Development Manager",
      line: "I built two new businesses.",
    },
    {
      name: "McKinsey & Company",
      logo: "/logos/career/mckinsey.svg",
      role: "Engagement Manager",
      line: "Management consultant. I led teams in Indonesia, Australia, the UK and Denmark.",
    },
    {
      name: "Bank of America",
      logo: "/logos/career/bank-of-america.svg",
      logoScale: 1.35,
      role: "Commodity Strategist",
      line: "Bank of America, London. Energy and agricultural commodities.",
    },
  ],
  educationLabel: "Education",
  education: [
    {
      school: "London School of Economics",
      logo: "/logos/career/lse.svg",
      degree: "MSc Econometrics & Mathematical Economics",
    },
    {
      school: "University of Copenhagen",
      logo: "/logos/career/university-of-copenhagen.svg",
      degree: "BSc & MSc Economics",
      detail: "95th percentile",
    },
    {
      school: "Dartmouth College",
      logo: "/logos/career/dartmouth.svg",
      degree: "Exchange year",
      detail: "GPA 3.96",
    },
  ],
  awardsLabel: "Awards",
  awards: ["IBM Watson AI Prize", "Creative Business Cup", "Green Entrepreneur of the Year", "Foodtech500"],
  stackLabel: "The tools I work with every day",
  /** Logos are the vendors' own marks. New ones are from Simple Icons, in public/logos/stack. */
  stack: [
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
  ],
}
