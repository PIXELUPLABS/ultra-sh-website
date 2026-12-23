import type { ProofMark } from "@/modules/home-v2/components/proof-icon";

/* The pricing page's copy, word for word from Figma ("Pricing", 3279:4290). */

export const HERO = {
  eyebrow: "Pricing",
  title: ["Every plan fee", "comes back as usage."],
  text: "Plans start at $0 a month. Every plan runs the same sandboxes at the same per-second prices. Only the limits change.",
  primary: { label: "Start on Starter", href: "/#hero" },
  secondary: { label: "Compare plans", href: "#compare" },
};

export const COMPARE = {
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
  note: "Hours assume a 2 vCPU · 4 GB sandbox at $0.0151 an hour, rounded down.",
};

/** a cell: a figure, or null (none) */
export type CompareCell = string | null;

export const COMPARE_GROUPS: { title: string; rows: { label: string; cells: CompareCell[] }[] }[] = [
  { title: "Limits", rows: [{ label: "Sandboxes at once", cells: ["10", "100", "200", "500", "1,000", "2,000"] }] },
  {
    title: "Usage",
    rows: [
      { label: "Usage included each month", cells: [null, "$20", "$100", "$250", "$500", "$2,000"] },
      { label: "Hours of 2 vCPU · 4 GB included", cells: [null, "1,324", "6,622", "16,556", "33,112", "132,450"] },
    ],
  },
];

export const SIZES = {
  title: "Four sandbox sizes,",
  dim: "each with clear pricing.",
  text: "One price per size covers CPU, memory and disk. Every size runs on every plan, billed per second.",
  note: "Monthly figures assume a sandbox running 24/7, 730 hours a month. Prices in US dollars.",
  /** the switch: each brings its price column forward */
  views: [
    { id: "hour", label: "Per hour" },
    { id: "month", label: "Per month" },
  ],
  columns: ["Size", "vCPU", "Memory", "Disk", "Per hour", "24/7 for a month"],
  rows: [
    ["small", "2", "4 GB", "40 GB", "$0.0151", "$11"],
    ["medium", "4", "8 GB", "60 GB", "$0.0301", "$22"],
    ["large", "8", "16 GB", "100 GB", "$0.0603", "$44"],
    ["xlarge", "12", "32 GB", "200 GB", "$0.1205", "$88"],
  ],
};

export const BALANCE = {
  amounts: ["$5", "$20", "$50", "$100"],
  auto: "Auto top-up",
  /** icons: modules/home-v2/components/proof-icon.tsx */
  items: [
    { icon: "card", title: "From your balance", text: "Once included usage is spent, sandboxes keep running at the same per-second rates, paid from your balance." },
    { icon: "pause", title: "$0.15 per GB a month", text: "A paused sandbox stops compute billing and costs only its disk. It still counts toward your plan’s limit." },
    { icon: "clock", title: "60 s minimum per start", text: "Each time a sandbox starts, at least 60 seconds are billed." },
  ] satisfies { icon: ProofMark; title: string; text: string }[],
};
