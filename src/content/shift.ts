export const shift = {
  /** The small line above the headline. Every story section has one, next to its progress bar. */
  label: "What's happening now",
  heading: "Everyone wants a software factory.",
  /** The section starts closed. This button opens the line, the drawing and the tools. */
  expand: "What is a software factory?",
  /** The one sentence under the heading. */
  sentence: "Your competitors are already building one. AI writes the code, and it ships faster than ever.",
  /** The drawing beside the closed section, where the other three have a video. A simple version of the full factory (Michael, 13 Dec 2026). */
  picture: {
    caption: "Inside a software factory",
    label: "A software factory: work moves through discovery, delivery and operations, past three gates, and what happens in production comes back as new work.",
  },
  /** One line above the drawing. */
  introduction: "Companies of every kind are building one: a harness around AI coding tools that lets them discover, build, ship and operate software faster than ever.",
  /** The label over the tools row, under the drawing. */
  toolsLabel: "The AI tools software factories are built on",
} as const;

/** The problem: what the factory costs the business when it builds everything. No answer here; that is the approach section. */
export const problem = {
  label: "The problem I solve",
  /** The heading. `punch` is its last words, set apart as a rust mark. */
  heading: "Your software factory builds whatever it's fed.",
  punch: "whatever it's fed.",
  /** The one sentence under the heading, so it has to say what the problem costs. */
  sentence: "Every request gets built. Your product gets heavier, and you pay to maintain features nobody uses.",
  expand: "Explore the problem",
  /** Above the picture, once the section is open. */
  introduction: "A feature used to take months, so most requests died in the queue. Now the factory ships them all.",
  /** The picture: what goes in, the factory, and what comes out as cost. */
  flow: {
    fed: {
      title: "What it's fed",
      items: ["Every customer request", "Every sales promise", "Every idea from a meeting"],
    },
    factory: { title: "Your software factory", line: "Builds all of it, fast" },
    costs: {
      title: "What it costs you",
      items: [
        "Your product gets heavier",
        "Customers can't find what they came for",
        "You pay to maintain features nobody uses",
      ],
    },
  },
  /** The name for all of it, under the picture. */
  verdict: "That is feature slop.",
} as const;
