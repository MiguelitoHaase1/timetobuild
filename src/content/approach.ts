export const approach = {
  label: "How I solve it",
  /** The turn in the story, the section's heading. The second line must end with `punch`. */
  statement: [
    "AI codes fast.",
    "Direct it into business outcomes.",
  ],
  /** The last words of the statement, set apart as a rust mark. */
  punch: "business outcomes.",
  /** The one sentence under the heading: what Time To Build does about it, and who with. */
  sentence: "Time To Build works alongside your leadership and product team, to build a business outcome factory.",
  expand: "The three things I deliver",
  /** Leads into the three cards. */
  leadIn: "Three things change:",
  todayLabel: "Today",
  afterLabel: "After",

  cards: [
    {
      number: "1",
      title: "Continuous discovery habits",
      icon: "discovery",
      open: "9 habits of great teams",
      today: "The backlog decides what gets built.",
      after: "Everyone who builds talks to customers, and that decides.",
    },
    {
      number: "2",
      title: "AI-assisted product team",
      icon: "team",
      open: "Team setup and tooling",
      today: "Engineers run the factory to ship faster.",
      after: "A full product team runs the factory as a product.",
    },
    {
      number: "3",
      title: "A service business model",
      icon: "service",
      open: "New ‘forward deployed’ roles",
      today: "Every customer's wish goes into the same product.",
      after: "A strong core, with services around it that customers pay for.",
    },
  ],
} as const;
