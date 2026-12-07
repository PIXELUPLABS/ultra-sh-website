export const PRICING_COPY = {
  eyebrow: "Pricing",
  text: "One price per sandbox size covers CPU, memory and disk. Billing is per second, with a 60-second minimum each time a sandbox starts.",
  sizes: "Sandbox sizes",
  sizeColumns: ["vCPU", "Memory", "Disk", "Per hour", "Running 24/7 for a month"],
  plans: "Plans",
  plansNote: "Included usage resets each month and does not roll over. Usage beyond it is paid from your balance at the rates above.",
  billing: "How billing works",
  example: {
    label: "Example",
    figure: "$0.76",
    text: "1,000 agent runs of 3 minutes each on a 2 vCPU, 4 GB sandbox: 50 hours × $0.0151 = $0.76.",
    cta: { label: "Create a sandbox", href: "/#pricing" },
  },
} as const;

export const SIZES = [
  { vcpu: "2", memory: "4 GB", disk: "40 GB", hourly: "$0.0151", monthly: "$11" },
  { vcpu: "4", memory: "8 GB", disk: "60 GB", hourly: "$0.0301", monthly: "$22" },
  { vcpu: "8", memory: "16 GB", disk: "100 GB", hourly: "$0.0603", monthly: "$44" },
  { vcpu: "12", memory: "32 GB", disk: "200 GB", hourly: "$0.1205", monthly: "$88" },
];

export interface Plan {
  name: string;
  from?: boolean;
  price: string;
  details?: { label: string; value: string }[];
  /** Pro: its tiers as a small table */
  tiers?: { columns: string[]; rows: string[][] };
}

export const PLANS: Plan[] = [
  { name: "Starter", price: "$0", details: [{ label: "Sandboxes at once", value: "10" }, { label: "What the fee covers", value: "Pay only for usage, from your balance" }] },
  { name: "Essentials", price: "$20", details: [{ label: "Sandboxes at once", value: "100" }, { label: "What the fee covers", value: "$20 of usage included" }] },
  {
    name: "Pro", from: true, price: "$100",
    tiers: {
      columns: ["Per month", "At once", "Usage included"],
      rows: [["$100", "200", "$100"], ["$250", "500", "$250"], ["$500", "1,000", "$500"], ["$2,000", "2,000", "$2,000"]],
    },
  },
];

export const BILLING = [
  "Billed per second while a sandbox runs. A paused sandbox costs only its disk, $0.15 per GB a month, and counts toward your plan’s limit.",
  "Top up by card from $5. Your first payment has a 7-day money-back guarantee.",
  "Balance never expires, and auto top-up keeps sandboxes running.",
  "Prices are in US dollars.",
];
