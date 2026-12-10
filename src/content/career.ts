/**
 * The career path inside the "Why me" block. Every fact is from Michael's CV: do not round, rename or add.
 * First person throughout. Lovable is in the past tense: he left in November 2026.
 */

export interface CareerRole {
  title: string
  years: string
  /** 0 is the first job. A role sits one step higher than the one before it, or level with it for a sideways move. */
  level: number
  /** Shown on the step when the move was a promotion inside the same firm. */
  promoted?: string
}

export interface CareerStop {
  name: string
  logo: string
  /** Tile colour behind the logo. White unless the mark needs its own. */
  tile?: string
  note: string
  roles: CareerRole[]
}

export interface CareerProof {
  value: number
  prefix?: string
  suffix?: string
  label: string
}

export interface CareerSchool {
  school: string
  logo: string
  degree: string
  detail: string
}

interface Career {
  heading: string
  intro: string
  axis: string
  stops: CareerStop[]
  proofLabel: string
  proof: CareerProof[]
  educationLabel: string
  education: CareerSchool[]
  awardsLabel: string
  awards: string[]
}

export const career: Career = {
  heading: "The path here",
  intro: "Banking, consulting, a startup of my own, then product leadership in big companies. Each step a little higher.",
  axis: "Seniority",
  stops: [
    {
      name: "Bank of America",
      logo: "/logos/career/bank-of-america.svg",
      note: "London. I modelled supply, demand and prices for energy and agricultural commodities.",
      roles: [{ title: "Commodity Strategist", years: "2007–2009", level: 0 }],
    },
    {
      name: "McKinsey & Company",
      logo: "/logos/career/mckinsey.svg",
      note: "Management consultant. I led project teams in Indonesia, Australia, the UK and Denmark.",
      roles: [
        { title: "Associate", years: "2010–2012", level: 1 },
        { title: "Engagement Manager", years: "2012–2013", level: 2, promoted: "Promoted 2012" },
      ],
    },
    {
      name: "Novozymes",
      logo: "/logos/career/novozymes.svg",
      note: "I built two new businesses: enzymes for animal health, and soy processing for feed.",
      roles: [{ title: "Senior Business Development Manager", years: "2013–2016", level: 3 }],
    },
    {
      name: "Plant Jammer",
      logo: "/logos/career/plant-jammer.svg",
      note: "My own VC-backed AI food startup. 18 people, €5M raised, 150,000 active users.",
      roles: [{ title: "Founder & CEO", years: "2016–2022", level: 4 }],
    },
    {
      name: "Novo Nordisk",
      logo: "/logos/career/novo-nordisk.svg",
      note: "I built a design-thinking team. Then 18 people reported to me, and I moved the team from SAFe towards empowered product teams.",
      roles: [
        { title: "Head of Digital Discovery & Portfolio Management", years: "2022–2024", level: 4 },
        { title: "Senior Director, Product Management & Discovery", years: "2024–2025", level: 5, promoted: "Promoted 2024" },
      ],
    },
    {
      name: "Jabra (GN)",
      logo: "/logos/career/jabra.svg",
      tile: "#FFD100",
      note: "Copenhagen. 40 people reported to me, building the software for Jabra's headsets and video conferencing.",
      roles: [{ title: "VP, Product Management & Design", years: "2025", level: 6 }],
    },
    {
      name: "Lovable",
      logo: "/logos/lovable-logo.svg",
      note: "I opened the Danish market from zero.",
      roles: [{ title: "Founding GTM lead, Denmark", years: "2026", level: 7 }],
    },
  ],
  proofLabel: "In numbers",
  proof: [
    { value: 5, prefix: "€", suffix: "M", label: "raised for Plant Jammer" },
    { value: 150000, label: "active users and 30,000 customers there" },
    { value: 40, label: "people reporting to me at Jabra" },
    { value: 18, label: "people reporting to me at Novo Nordisk" },
    { value: 4, label: "countries where I led McKinsey teams" },
    { value: 2, label: "new businesses built at Novozymes" },
  ],
  educationLabel: "Education",
  education: [
    {
      school: "London School of Economics",
      logo: "/logos/career/lse.svg",
      degree: "MSc Econometrics & Mathematical Economics",
      detail: "2006–07",
    },
    {
      school: "University of Copenhagen",
      logo: "/logos/career/university-of-copenhagen.svg",
      degree: "BSc & MSc Economics",
      detail: "2002–07 · 95th percentile",
    },
    {
      school: "Dartmouth College",
      logo: "/logos/career/dartmouth.svg",
      degree: "Exchange year",
      detail: "GPA 3.96",
    },
  ],
  awardsLabel: "Awards",
  awards: [
    "IBM Watson AI Prize",
    "Creative Business Cup",
    "Green Entrepreneur of the Year",
    "Foodtech500",
    "3rd place, Global Econometric Game (for LSE)",
  ],
}

/** How many levels the staircase climbs, counting the first step. */
export const careerSteps = Math.max(...career.stops.flatMap((stop) => stop.roles.map((role) => role.level))) + 1
