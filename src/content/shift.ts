export const shift = {
  eyebrow: "Why now",
  heading: "Everyone wants a software factory.",
  /** The section opens closed. This button opens the line, the drawing and the tools. */
  expand: "What is a software factory?",
  /** Between the heading and the button: makes people open it. */
  teaser: "Your competitors are already building one. Most leave out the part that decides whether it pays off. See the whole factory in one drawing.",
  /** One line above the drawing. */
  introduction: "Companies of every kind are building one: a harness around AI coding tools that lets them discover, build, ship and operate software faster than ever.",
  /** The label over the tools row, under the drawing. */
  toolsLabel: "The AI tools software factories are built on",
} as const;

/** The problem: its own section, on its own colour, between "Why now" and the deliverables. */
export const problem = {
  eyebrow: "The problem",
  /** The cause, above the statement: what a factory without discovery does, and what that costs the business (Michael, 12 Dec 2026). `punch` gets the coral mark. */
  cause: {
    lead: "Your software factory builds",
    punch: "whatever it's fed.",
    cost: "A feature used to take months, so most requests died in the queue. Now the factory ships them all. Your product gets heavier, customers can't find what they came for, and you pay to maintain features nobody uses. That is feature slop.",
  },
  /** Set very large: two lines. The second must end with `punch`. */
  statement: [
    "Most factories are built for delivery.",
    "Discovery decides whether they produce business outcomes.",
  ],
  /** The last words of the statement, set apart as a highlighter mark. */
  punch: "business outcomes.",
  /** What Michael does about it, under the statement. */
  promise: "At Time To Build, I make sure your software factory has great, fast discovery built in.",
  /** The eight slides from the "Hej fra Michael" page. The button under the promise opens them. */
  slides: {
    open: "The problem in eight slides",
    hint: "Swipe through it in a minute",
    /** Under the title while the box is open. */
    close: "Swipe, or use the arrows.",
    items: [
      { src: "/slides/slide-1.jpg", alt: "Coding got 10× faster. Did your apps get 10× better?" },
      { src: "/slides/slide-2.jpg", alt: "A phone with the same apps and a few more buttons." },
      { src: "/slides/slide-3.jpg", alt: "Fast AI delivery bottlenecked by manual customer discovery." },
      { src: "/slides/slide-4.jpg", alt: "A product backlog filled with unchallenged feature requests." },
      { src: "/slides/slide-5.jpg", alt: "Feature overload makes booking a meeting room complicated." },
      { src: "/slides/slide-6.jpg", alt: "AI-assisted discovery: learn from customers, decide, and adapt." },
      { src: "/slides/slide-7.jpg", alt: "One heavy product becomes tailored tools for each person." },
      { src: "/slides/slide-8.jpg", alt: "Learn how you can work like the best teams around a software factory. Book 15 minutes." },
    ],
  },
} as const;
