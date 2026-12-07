export const CAPABILITIES_COPY = {
  eyebrow: "Capabilities",
  text: "What every Ultra sandbox includes, next to the agent sandboxes teams compare us with.",
  feature: "Feature",
  note: "Public list prices in USD, checked on 23 November 2026. Features from each provider's docs, checked [date].",
} as const;

export const CAPABILITY_PROVIDERS = ["Ultra", "boat", "E2B", "Daytona", "Modal"];

/** a cell: a price, yes, no, or a short word ("Setup", "Coming") */
export type Cell = { price: string } | "yes" | "no" | { note: string };

export interface CapabilityRow {
  feature: string;
  /** one per provider, Ultra first */
  cells: Cell[];
}

export const CAPABILITY_ROWS: CapabilityRow[] = [
  { feature: "Price per hour, 2 vCPU · 4 GB", cells: [{ price: "$0.0151" }, { price: "$0.018" }, { price: "$0.166" }, { price: "$0.166" }, { price: "$0.238" }] },
  { feature: "Own kernel (microVM)", cells: ["yes", "yes", "yes", "no", "no"] },
  { feature: "Sessions of 24 hours or more", cells: ["yes", "yes", "yes", "yes", "yes"] },
  { feature: "Persistent disk", cells: ["yes", "yes", "yes", "yes", { note: "Setup" }] },
  { feature: "Fork or clone a sandbox", cells: [{ note: "Coming" }, "yes", "yes", "yes", "yes"] },
  { feature: "Secret proxy", cells: ["no", "yes", "yes", "yes", "no"] },
];
