/* The home page's copy, word for word from the Figma "LP V1" frame. */

export const HERO = {
  intro:
    "The fastest, most affordable cloud computers your agents can spin up, pause, fork and throw away. Each one is an isolated microVM on servers we own, from $0.0151 an hour, billed per second.",
  install: {
    /* the design shows the macOS tab; the same script installs on Linux (Windows: see the build report) */
    tabs: ["Linux", "macOS", "Windows"],
    active: 1,
    command: "curl -fsSL https://ultra.sh/install | sh",
    copy: "Copy",
    copied: "Copied",
  },
  primary: { label: "Create a sandbox", href: "/#pricing" },
  secondary: { label: "Compare prices", href: "/#prices" },
  note: "Start on Starter for $0 a month. Top up from $5 and pay per second.",
  trust: ["35,000+ active customers", "on the Ultra network.", "Hosting since 2011."],
  status: ["Sandbox · running", "2 vCPU · 4 GB · 40 GB"],
} as const;

export const PROOFS = [
  { title: "Pause and resume", text: "Memory and running processes kept" },
  { title: "$0.0151 an hour", text: "2 vCPU, 4 GB of memory, 40 GB of disk" },
  { title: "People, 24/7", text: "Real support around the clock" },
];
