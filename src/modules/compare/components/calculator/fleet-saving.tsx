import { money, type FleetQuote } from "../../lib/fleet-model";

/** The year's saving against the cheapest other provider, and the fleet it was priced for. */
export function FleetSaving({ quote }: { quote: FleetQuote }) {
  return (
    <div className="cp-saving">
      <div className="cp-saving__top">
        <p className="cp-saving__label">
          <span>Annual saving</span>
          <span className="cp-saving__vs" data-out="vs">{`vs ${quote.vs}`}</span>
        </p>
        <p className="cp-saving__value">
          <b data-out="saving">{money(quote.annualSaving)}</b>
          <span>/ year</span>
        </p>
      </div>
      <p className="cp-saving__fleet">
        <span data-out="fleet">{quote.fleet}</span>
        <span className="cp-saving__mo" data-out="ultraMo">{`${money(quote.ultraMonthly)}/mo`}</span>
      </p>
    </div>
  );
}
