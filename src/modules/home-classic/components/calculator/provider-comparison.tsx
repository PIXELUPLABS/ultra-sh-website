import { COMPETITORS, ULTRA } from "../../data/calculator";
import { providerMonthly } from "../../lib/calculator-model";

/** The same workload elsewhere: each provider's month at its multiple of Ultra's. */
export function ProviderComparison({ ultraMonthly }: { ultraMonthly: number }) {
  return (
    <div className="cmp" aria-live="polite">
      <div className="cmp__item cmp__item--ultra">
        <p className="cmp__name">{ULTRA.name}</p>
        <div className="cmp__line">
          <span className="cmp__track">
            <i className="cmp__bar" data-ultra-bar=""></i>
          </span>
          <span className="cmp__cost" data-cost={ULTRA.multiple}>
            {providerMonthly(ultraMonthly, ULTRA.multiple)}
          </span>
          <span className="cmp__x" aria-hidden="true"></span>
        </div>
      </div>
      {COMPETITORS.map(({ name, multiple }) => (
        <div className="cmp__item" key={name}>
          <p className="cmp__name">{name}</p>
          <div className="cmp__line">
            <span className="cmp__track"></span>
            <span className="cmp__cost" data-cost={multiple}>
              {providerMonthly(ultraMonthly, multiple)}
            </span>
            <span className="cmp__x">{`${multiple.toFixed(1)}x`}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
