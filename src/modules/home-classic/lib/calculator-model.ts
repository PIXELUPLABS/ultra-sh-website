import {
  COMPETITORS,
  HOURS_PER_MONTH,
  PEAK_VMS,
  PLAN_MINIMUM,
  SAVING_VS,
  SESSION_COUNTS,
  SESSION_LENGTHS,
  ULTRA,
  VM_SIZES,
  type CalculatorKey,
  type CalculatorState,
} from "../data/calculator";

/* What a month of VM time costs on Ultra vs other providers. VM hours = sessions × session length,
   capped at the peak VMs running all month; Ultra's month = those hours × the size's hourly rate, with
   the plan minimum. Every other provider costs its multiple of Ultra's month; the annual saving is
   against SAVING_VS. Pure functions: the server renders the first state with them, the page effect
   every later one. */

/** 1000 → "1k", 1000000 → "1M". */
export const shortCount = (n: number): string => (n >= 1e6 ? n / 1e6 + "M" : n >= 1000 ? n / 1000 + "k" : String(n));

/** Whole dollars: "$1,234". */
export const money = (n: number): string => "$" + Math.round(n).toLocaleString("en-US");

/** Cents below $10, whole dollars above. */
export const cents = (n: number): string => "$" + (n < 10 ? n.toFixed(2) : Math.round(n).toLocaleString("en-US"));

/** A provider's month at Ultra's monthly cost. */
export const providerMonthly = (ultraMonthly: number, multiple: number): string => `${money(ultraMonthly * multiple)}/mo`;

/** The figure beside each slider. */
export function sliderOutput(key: CalculatorKey, v: number): string {
  switch (key) {
    case "sessions":
      return `${shortCount(SESSION_COUNTS[v])} session${SESSION_COUNTS[v] === 1 ? "" : "s"}`;
    case "length":
      return SESSION_LENGTHS[v][1];
    case "peak":
      return `${shortCount(PEAK_VMS[v])} VMs`;
    case "size":
      return `${VM_SIZES[v].vcpu} vCPU · ${VM_SIZES[v].ramGb} GB`;
  }
}

export interface Quote {
  /** Ultra's month, $ */
  ultraMonthly: number;
  /** a year's saving against SAVING_VS, $ */
  annualSaving: number;
  /** the working: "1,000 × 30 min × $0.018/h = $9.00 · $20 plan minimum" */
  formula: string;
  /** the fleet in words: "1k × 30 min on Small" */
  fleet: string;
}

export function quote(state: CalculatorState): Quote {
  const size = VM_SIZES[state.size];
  const n = SESSION_COUNTS[state.sessions];
  const [len, lenLabel] = SESSION_LENGTHS[state.length];
  const peak = PEAK_VMS[state.peak];
  const capped = n * len > peak * HOURS_PER_MONTH;
  const cost = (capped ? peak * HOURS_PER_MONTH : n * len) * size.hourly;
  const ultraMonthly = Math.max(PLAN_MINIMUM, cost);
  const rate = `$${size.hourly.toFixed(3)}/h`;
  const formula =
    (capped
      ? `${peak.toLocaleString("en-US")} VMs × ${HOURS_PER_MONTH} h × ${rate} = ${cents(cost)}`
      : `${n.toLocaleString("en-US")} × ${lenLabel} × ${rate} = ${cents(cost)}`) +
    (cost < PLAN_MINIMUM ? ` · $${PLAN_MINIMUM} plan minimum` : "");
  const fleet = capped ? `${shortCount(peak)} VMs all month on ${size.name}` : `${shortCount(n)} × ${lenLabel} on ${size.name}`;
  return { ultraMonthly, annualSaving: ultraMonthly * (SAVING_VS.multiple - 1) * 12, formula, fleet };
}

/** Ultra's bar against the most expensive provider's. */
export const ULTRA_BAR_SHARE = ULTRA.multiple / Math.max(ULTRA.multiple, ...COMPETITORS.map((p) => p.multiple));
