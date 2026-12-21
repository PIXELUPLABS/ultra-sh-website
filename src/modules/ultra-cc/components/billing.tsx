"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import { cx } from "@/lib/utils/cx";
import { CURRENCIES, CYCLES, type Currency, type Cycle, type PlanId, PRICES } from "../data";

/*
 * The plans' currency and billing cycle, as ultra.cc's switches: one choice for the whole page, so the HDD and
 * NVMe plans' switches move together. Each card's price reads it.
 */

type Billing = { currency: Currency; cycle: Cycle; setCurrency: (c: Currency) => void; setCycle: (c: Cycle) => void };

const BillingContext = createContext<Billing | null>(null);

function useBilling(): Billing {
  const b = useContext(BillingContext);
  if (!b) throw new Error("useBilling outside <BillingProvider>");
  return b;
}

export function BillingProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("eur");
  const [cycle, setCycle] = useState<Cycle>("monthly");
  return <BillingContext.Provider value={{ currency, cycle, setCurrency, setCycle }}>{children}</BillingContext.Provider>;
}

/** the two switches: currency, then billing cycle */
export function BillingSwitches() {
  const { currency, cycle, setCurrency, setCycle } = useBilling();
  return (
    <div className="uc-switches">
      <div className="uc-switch" role="toolbar" aria-label="Currency">
        {CURRENCIES.map((c) => (
          <button key={c.id} type="button" className={cx("uc-switch__opt", c.id === currency && "is-on")} aria-pressed={c.id === currency} aria-label={c.name} onClick={() => setCurrency(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="uc-switch uc-switch--cycle" role="toolbar" aria-label="Billing cycle">
        {CYCLES.map((c) => (
          <button key={c.id} type="button" className={cx("uc-switch__opt", c.id === cycle && "is-on")} aria-pressed={c.id === cycle} title={c.title} onClick={() => setCycle(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** a plan's price per month and how it is billed, in the chosen currency and cycle */
export function PlanPrice({ id }: { id: PlanId }) {
  const { currency, cycle } = useBilling();
  const [perMonth, billed] = PRICES[id][currency][cycle];
  return (
    <div className="uc-plan__price" aria-live="polite">
      <p className="uc-plan__amount">
        <span>{perMonth}</span>
        <span className="uc-unit">/mo</span>
      </p>
      <p className="uc-unit uc-plan__billed">{billed}</p>
    </div>
  );
}
