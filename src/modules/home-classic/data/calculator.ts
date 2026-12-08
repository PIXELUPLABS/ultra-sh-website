/* Inputs, prices and the comparison follow boat.dev's pricing calculator (placeholders until Ultra's
   own). The maths lives in ../lib/calculator-model.ts. */

export interface VmSize {
  name: string;
  vcpu: number;
  ramGb: number;
  diskGb: number;
  /** listed price, $/month */
  monthly: number;
  /** billed rate, $/hour */
  hourly: number;
}

export const VM_SIZES: VmSize[] = [
  { name: "Small", vcpu: 2, ramGb: 4, diskGb: 51, monthly: 13, hourly: 0.018 },
  { name: "Default", vcpu: 4, ramGb: 8, diskGb: 51, monthly: 26, hourly: 0.036 },
  { name: "Large", vcpu: 8, ramGb: 16, diskGb: 111, monthly: 53, hourly: 0.072 },
  { name: "XLarge", vcpu: 16, ramGb: 32, diskGb: 251, monthly: 146, hourly: 0.2 },
];

export const SESSION_COUNTS = [1, 10, 100, 1000, 10000, 100000, 1000000];

/** [hours, label] */
export const SESSION_LENGTHS: [hours: number, label: string][] = [
  [0.5, "30 min"], [1, "1 h"], [4, "4 h"], [8, "8 h"], [24, "24 h"], [240, "10 d"], [720, "30 d"],
];

export const PEAK_VMS = [10, 50, 100, 250, 500, 1000, 2000];

/** The smallest plan: a month never costs less. */
export const PLAN_MINIMUM = 20;
/** Hours in a month of VM time. */
export const HOURS_PER_MONTH = 730;

/** The same workload elsewhere: each provider's monthly cost is Ultra's times its multiple. */
export interface Provider {
  name: string;
  multiple: number;
}

export const ULTRA: Provider = { name: "Ultra", multiple: 1 };

export const COMPETITORS: Provider[] = [
  { name: "Cloudflare", multiple: 3.35 },
  { name: "Modal", multiple: 4 },
  { name: "Daytona", multiple: 5.2 },
  { name: "Vercel", multiple: 5.3 },
];

/** The annual saving is shown against this provider. */
export const SAVING_VS = COMPETITORS[0];

export type CalculatorKey = "sessions" | "length" | "peak" | "size";

export type CalculatorState = Record<CalculatorKey, number>;

export interface SliderDef {
  key: CalculatorKey;
  label: string;
  ariaLabel: string;
  /** the scale marks under the slider, one per stop */
  marks: string[];
}

export const SLIDERS: SliderDef[] = [
  { key: "sessions", label: "Sessions / month", ariaLabel: "Sessions per month", marks: ["1", "10", "100", "1k", "10k", "100k", "1M"] },
  { key: "length", label: "Session", ariaLabel: "Session length", marks: ["30m", "1h", "4h", "8h", "24h", "10d", "30d"] },
  { key: "peak", label: "Peak VMs at once", ariaLabel: "Peak VMs at once", marks: ["10", "50", "100", "250", "500", "1k", "2k"] },
  { key: "size", label: "Per VM", ariaLabel: "Size per VM", marks: ["2", "4", "8", "16"] },
];

/** Each slider's starting stop. */
export const INITIAL_STATE: CalculatorState = { sessions: 3, length: 0, peak: 1, size: 0 };

export const PLAN_LIMITS = [
  "$20 plan = $20 of VM time for that month. It does not carry over.",
  "100 to 2,000 VMs at once, by plan.",
  "200 to 2,400 starts a day included, by plan.",
  "VM time billed per second, only while running.",
];
