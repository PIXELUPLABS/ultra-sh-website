import { SAVING_VS } from "../../data/calculator";
import { money, type Quote } from "../../lib/calculator-model";

/** The year's saving against SAVING_VS, its working and the fleet it was priced for. */
export function AnnualSaving({ quote }: { quote: Quote }) {
  return (
    <div className="saving">
      <div className="saving__top">
        <p className="saving__label">
          <span>Annual saving</span>
          <span className="saving__vs">{`vs ${SAVING_VS.name}`}</span>
        </p>
        <p className="saving__value">
          <b data-out="saving">{money(quote.annualSaving)}</b>
          <span>/ year</span>
        </p>
        <p className="saving__calc" data-out="formula">
          {quote.formula}
        </p>
      </div>
      <p className="saving__fleet">
        <span data-out="fleet">{quote.fleet}</span>
        <span className="saving__mo" data-out="ultraMo">{`${money(quote.ultraMonthly)}/mo`}</span>
      </p>
    </div>
  );
}
