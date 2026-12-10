export const shift = {
  eyebrow: "Why now",
  heading: "Everyone wants a software factory.",
  /** The section opens closed. This button opens the line, the drawing and the tools. */
  expand: "What is a software factory?",
  /** One line above the drawing. */
  introduction: "Companies of every kind are building one: a harness around AI coding tools that lets them discover, build, ship and operate software faster than ever.",
  /** The label over the tools row, under the drawing. */
  toolsLabel: "The AI tools software factories are built on",
} as const;

/** The problem: its own section, on its own colour, between "Why now" and the deliverables. */
export const problem = {
  eyebrow: "The problem",
  /** Set very large: two lines. The second must end with `punch`. */
  statement: [
    "Most factories are built for delivery.",
    "Discovery decides whether they produce business outcomes.",
  ],
  /** The last words of the statement, set apart as a highlighter mark. */
  punch: "business outcomes.",
  /** What Michael does about it, under the statement. */
  promise: "At Time To Build, I make sure your software factory has great, fast discovery built in.",
} as const;
