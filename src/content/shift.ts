export const shift = {
  eyebrow: "Why now",
  heading: "Why it is 'Time To Build'",
  introduction: [
    "Companies of every kind are building software factories: harnesses around AI coding tools that let them discover, prototype, build, deploy and operate software, faster than ever.",
    "The next chapter is already visible. Leading companies will open parts of that factory to their customers' agents. Customers will build tailored software on top of the company's business logic, APIs and data.",
    "Those that don't move will be outcompeted. Those that do have a unique advantage: nobody knows their customers better.",
  ],
  /** The last words of the last paragraph, set in coral. */
  punch: "nobody knows their customers better.",
  /** Labels for the diagram. They repeat words from the paragraphs, so the picture adds no new claims. */
  diagram: {
    label: "Customers' agents build tailored software on top of the company's software factory and its business logic, APIs and data.",
    today: "Today",
    next: "Next",
    agents: "Your customers' agents",
    tailored: "Tailored software",
    factory: "Your software factory",
    stages: ["Discover", "Prototype", "Build", "Deploy", "Operate"],
    core: ["Business logic", "APIs", "Data"],
  },
} as const;
