export const DIFFERENCE_COPY = { eyebrow: "The difference" } as const;

export interface DifferenceRow {
  code: string;
  title: string;
  dim: string;
  /** the title sits 2.9rem lower in the design (an empty label row above it) */
  lowered?: boolean;
  text: string;
  /** the illustration (components/difference/difference-art.tsx) */
  art: "cpu" | "network" | "hardware";
  /** what the illustration shows, for screen readers */
  alt: string;
  learnMore: { href: string; context: string };
}

/* "Learn more" has no page to go to yet: each goes to the closest section here (see the build report) */
export const DIFFERENCE_ROWS: DifferenceRow[] = [
  {
    code: "D/001", title: "Top single-core", dim: " speed.",
    text: "Builds, tests and installs lean on one core at a time. Ours are among the fastest you can rent, so every step finishes sooner.",
    art: "cpu", alt: "A processor with its heat spreader lifted, one core lit",
    learnMore: { href: "#performance", context: "about single-core speed" },
  },
  {
    code: "D/002", title: "Our own", dim: " tier-1 network.", lowered: true,
    text: "Every location is tier-1 and runs on a network we own, so packages, models and data arrive fast.",
    art: "network", alt: "Our own switch with its tier-1 uplink",
    learnMore: { href: "/contact#locations", context: "about our network" },
  },
  {
    code: "D/003", title: "Servers", dim: " we run ourselves.",
    text: "We don’t resell someone else’s cloud. We own and tune the machines under your sandboxes, in multiple locations around the world.",
    art: "hardware", alt: "One of our own machines, tuned by us",
    learnMore: { href: "/company", context: "about our servers" },
  },
];
