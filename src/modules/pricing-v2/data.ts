/* The pricing page's copy, word for word from Figma ("Pricing", 3279:4290). */

export const HERO = {
  eyebrow: "Pricing",
  title: ["Every plan fee", "comes back as usage."],
  text: "Plans start at $0 a month. Every plan runs the same sandboxes at the same per-second prices. Only the limits change.",
  primary: { label: "Start on Starter", href: "#plans" },
  secondary: { label: "Compare plans", href: "#compare" },
};

export const PLANS = {
  label: "Plans · per month",
  note: "Every paid plan’s fee comes back as the same amount of usage each month. Included usage resets monthly and doesn’t roll over.",
};

type PlanRow = { label: string; value: string; none?: boolean };
const rows = (atOnce: string, usage: string, none = false): PlanRow[] => [
  { label: "At once", value: atOnce },
  { label: "Usage included", value: usage, none },
  { label: "Extra usage", value: "From balance" },
  { label: "Sandbox sizes", value: "All four" },
  { label: "Billing", value: "Per second" },
];

export const PLAN_CARDS = [
  { name: "Starter", price: "$0", rows: rows("10", "—", true), button: "Start on Starter", featured: true },
  { name: "Essentials", price: "$20", rows: rows("100", "$20"), button: "Choose Essentials" },
];

export const PRO = {
  name: "Pro",
  price: "$100",
  columns: ["Per month", "At once", "Usage"],
  tiers: [
    ["$100", "200", "$100"],
    ["$250", "500", "$250"],
    ["$500", "1,000", "$500"],
    ["$2,000", "2,000", "$2,000"],
  ],
  button: "Choose Pro",
};

export const COMPARE = {
  eyebrow: "Compare plans",
  title: "One powerful sandbox",
  dim: "with six flexible plans",
  text: "Every plan includes every sandbox size and feature. Plans differ in how many sandboxes run at once and how much usage comes back each month.",
  planLabel: "Plan",
  plans: [
    { name: "Starter", price: "$0 / month" },
    { name: "Essentials", price: "$20 / month" },
    { name: "Pro 200", price: "$100 / month" },
    { name: "Pro 500", price: "$250 / month" },
    { name: "Pro 1,000", price: "$500 / month" },
    { name: "Pro 2,000", price: "$2,000 / month" },
  ],
  note: "Hours assume a 2 vCPU · 4 GB sandbox at $0.0151 an hour, rounded down. Feature availability per plan to be confirmed before launch.",
};

/** a cell: a figure, true (a check) or null (none) */
export type CompareCell = string | true | null;
const all = (): CompareCell[] => Array<CompareCell>(6).fill(true);

export const COMPARE_GROUPS: { title: string; rows: { label: string; cells: CompareCell[] }[] }[] = [
  { title: "Limits", rows: [{ label: "Sandboxes at once", cells: ["10", "100", "200", "500", "1,000", "2,000"] }] },
  {
    title: "Usage",
    rows: [
      { label: "Usage included each month", cells: [null, "$20", "$100", "$250", "$500", "$2,000"] },
      { label: "Hours of 2 vCPU · 4 GB included", cells: [null, "1,324", "6,622", "16,556", "33,112", "132,450"] },
    ],
  },
  {
    title: "Sandboxes",
    rows: ["All four sizes, 2 to 12 vCPU", "One Firecracker microVM per sandbox", "Pause and resume with memory kept", "Web terminal, files, logs and usage"].map((label) => ({ label, cells: all() })),
  },
  {
    title: "Teams and security",
    rows: ["Owner, Developer, Billing and Viewer roles", "API keys, two-factor and passkeys"].map((label) => ({ label, cells: all() })),
  },
  { title: "Support", rows: [{ label: "People on duty 24/7", cells: all() }] },
];

export const SIZES = {
  eyebrow: "Sandbox sizes",
  title: "Four sandbox sizes,",
  dim: "each with clear pricing.",
  text: "One price per size covers CPU, memory and disk. Every size runs on every plan, billed per second.",
  facts: ["Billed per second", "60-second minimum per start", "Paused sandboxes: disk only"],
  note: "Monthly figures assume a sandbox running 24/7, 730 hours a month. Prices in US dollars.",
  button: { label: "Read the docs", href: "/#hero" },
  columns: ["Size", "vCPU", "Memory", "Disk", "Per hour", "24/7 for a month"],
  rows: [
    ["small", "2", "4 GB", "40 GB", "$0.0151", "$11"],
    ["medium", "4", "8 GB", "60 GB", "$0.0301", "$22"],
    ["large", "8", "16 GB", "100 GB", "$0.0603", "$44"],
    ["xlarge", "12", "32 GB", "200 GB", "$0.1205", "$88"],
  ],
};

export const BALANCE = {
  eyebrow: "Past the plan",
  title: "One powerful sandbox,",
  dim: "six flexible plans",
  text: "Once included usage is spent, sandboxes keep running at the same per-second rates, paid from your balance.",
  label: "From your balance",
  note: "Top up by card from $5. Your balance never expires, and auto top-up keeps sandboxes running.",
  items: [
    { label: "Running sandboxes", figure: "$0.0151", unit: "an hour · 2 vCPU · 4 GB", text: "Billed per second at the size rates above once your plan’s included usage is spent.", lines: 3 },
    { label: "Paused sandboxes", figure: "$0.15", unit: "per GB a month", text: "A paused sandbox stops compute billing and costs only its disk. It still counts toward your plan’s limit." },
    { label: "Starts", figure: "60 s", unit: "minimum per start", text: "Each time a sandbox starts, at least 60 seconds are billed." },
  ],
};
