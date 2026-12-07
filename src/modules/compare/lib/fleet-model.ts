import { OTHER_PROVIDERS, PLANS, type FleetKey, type FleetState } from "../data/calculator";

/* What the fleet costs a month on Ultra and elsewhere. Ultra: VMs × the plan's price. Another provider:
   VMs × the size in units of 2 vCPU · 4 GB × its month per unit. The annual saving is against the
   cheapest other provider. Ops time and engineer cost are shown but, as in the design's figures, not
   added to either side. Pure functions: the server renders the first state, the page effect the rest. */

/** Whole dollars: "$1,920". */
export const money = (n: number): string => "$" + Math.round(n).toLocaleString("en-US");

/** A provider's price against Ultra's: one decimal below 10×, the nearest half above ("1.1x", "14.5x", "21x"). */
export function multiple(k: number): string {
  const r = k < 10 ? Math.round(k * 10) / 10 : Math.round(k * 2) / 2;
  return `${r}x`;
}

/** The figure beside each slider. */
export function fleetOutput(key: FleetKey, v: number): string {
  switch (key) {
    case "vms":
      return `${v} VM${v === 1 ? "" : "s"}`;
    case "size":
      return `${PLANS[v].vcpu} vCPU · ${PLANS[v].ramGb} GB`;
    case "ops":
      return `${v} h`;
    case "rate":
      return `$${v} / hour`;
  }
}

export interface FleetQuote {
  ultraMonthly: number;
  others: { name: string; monthly: number; multiple: string }[];
  /** the cheapest other provider */
  vs: string;
  annualSaving: number;
  /** "40 × Large on Ultra" */
  fleet: string;
}

const UNIT_PRICE = PLANS[0].monthly;

export function fleetQuote(state: FleetState): FleetQuote {
  const plan = PLANS[state.size];
  const units = plan.monthly / UNIT_PRICE;
  const ultraMonthly = state.vms * plan.monthly;
  const others = OTHER_PROVIDERS.map((p) => ({
    name: p.name,
    monthly: state.vms * units * p.unitMonthly,
    multiple: multiple(p.unitMonthly / UNIT_PRICE),
  }));
  const cheapest = others.reduce((a, b) => (b.monthly < a.monthly ? b : a));
  const name = plan.name[0].toUpperCase() + plan.name.slice(1);
  return {
    ultraMonthly,
    others,
    vs: cheapest.name,
    annualSaving: (cheapest.monthly - ultraMonthly) * 12,
    fleet: `${state.vms} × ${name} on Ultra`,
  };
}
