/* The fleet calculator. Copy and the starting figures are the design's; the maths is in ../lib/fleet-model.ts. */

export const CALC_COPY = {
  eyebrow: "Calculator",
  /** the head's text (not in the design, which had none: written for the head's text column) */
  text: "Set your fleet and see its month on Ultra and at four other providers, and what a year on Ultra saves.",
  included: "Included with every plan",
  plans: "Ultra VM plans",
} as const;

export const INCLUDED = [
  "Unmanaged cloud VMs: you run the OS and apps, we operate the infrastructure.",
  "Actively managed hosts with spare capacity held in reserve.",
  "Real people on support 24/7, from the team behind Ultra.cc.",
  "Flat monthly price per VM, in USD.",
];

export interface UltraPlan {
  name: string;
  vcpu: number;
  ramGb: number;
  diskGb: number;
  /** $/month */
  monthly: number;
}

export const PLANS: UltraPlan[] = [
  { name: "small", vcpu: 2, ramGb: 4, diskGb: 80, monthly: 12 },
  { name: "medium", vcpu: 4, ramGb: 8, diskGb: 160, monthly: 24 },
  { name: "large", vcpu: 8, ramGb: 16, diskGb: 320, monthly: 48 },
  { name: "xlarge", vcpu: 16, ramGb: 32, diskGb: 640, monthly: 96 },
];

/**
 * The same fleet elsewhere: a month of one VM per 2 vCPU · 4 GB (the smallest size), $. Worked back from
 * the design's figures for 40 × 8 vCPU (boat $2,080, E2B $19,360, Modal $27,840, Vercel Sandbox $39,840).
 */
export interface OtherProvider {
  name: string;
  unitMonthly: number;
}

export const OTHER_PROVIDERS: OtherProvider[] = [
  { name: "boat", unitMonthly: 13 },
  { name: "E2B", unitMonthly: 121 },
  { name: "Modal", unitMonthly: 174 },
  { name: "Vercel Sandbox", unitMonthly: 249 },
];

export type FleetKey = "vms" | "size" | "ops" | "rate";
export type FleetState = Record<FleetKey, number>;

export interface FleetSlider {
  key: FleetKey;
  label: string;
  ariaLabel: string;
  min: number;
  max: number;
  marks: { label: string; value: number }[];
}

const marks = (values: number[], fmt: (v: number) => string = String) => values.map((v) => ({ label: fmt(v), value: v }));

export const FLEET_SLIDERS: FleetSlider[] = [
  { key: "vms", label: "Virtual machines", ariaLabel: "Virtual machines", min: 0, max: 100, marks: marks([0, 20, 40, 60, 80, 100]) },
  /* one stop per plan size */
  { key: "size", label: "Size per VM", ariaLabel: "Size per VM", min: 0, max: 3, marks: PLANS.map((p, i) => ({ label: String(p.vcpu), value: i })) },
  { key: "ops", label: "Infra ops time per month", ariaLabel: "Infra ops time per month, hours", min: 0, max: 160, marks: marks([0, 40, 80, 120, 160]) },
  { key: "rate", label: "Average engineer cost", ariaLabel: "Average engineer cost, dollars per hour", min: 50, max: 150, marks: marks([50, 75, 100, 125, 150], (v) => `$${v}`) },
];

/** The design's starting fleet: 40 × large, 120 h of ops a month at $95 an hour. */
export const INITIAL_FLEET: FleetState = { vms: 40, size: 2, ops: 120, rate: 95 };
