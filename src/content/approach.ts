export const approach = {
  eyebrow: "Deliverables",
  heading: "What I deliver",
  subheading: "Three things. I put them in place alongside your leadership and your team.",
  cardEyebrow: "Deliverable",
  /** Sits under the three cards: how an engagement runs, as three steps on a line. */
  engagementLabel: "How an engagement runs",
  engagement: [
    { step: "3 to 18 months", line: "I work alongside your team." },
    { step: "Handover", line: "I leave behind a team that runs without me." },
    { step: "Coaching", line: "I step back and coach." },
  ],

  cards: [
    {
      number: "1",
      title: "A continuous discovery model",
      icon: "discovery",
      open: "Open the nine rituals",
      description: "I train your team in the processes, rituals, and tools that ensure that your software captures business value with AI.",
    },
    {
      number: "2",
      title: "The team",
      icon: "team",
      open: "Open the team and its tools",
      description: "I define and build the team that runs your factory as a product. Then I train each person until they hold an AI driver's licence.",
    },
    {
      number: "3",
      title: "A service model",
      icon: "service",
      open: "Open the two roles",
      description: "I deliver the service model attached to your factory, one you can monetize. Software is close to free, so you tailor your offering to each customer. That tailoring is what customers pay for.",
    },
  ],
} as const;
