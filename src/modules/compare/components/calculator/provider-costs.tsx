import { money, type FleetQuote } from "../../lib/fleet-model";

/** The fleet's month on Ultra and at each other provider, with its multiple of Ultra's. */
export function ProviderCosts({ quote }: { quote: FleetQuote }) {
  return (
    <div className="cp-costs" aria-live="polite">
      <div className="cp-cost cp-cost--ultra">
        <p className="cp-cost__name">Ultra</p>
        <div className="cp-cost__line">
          <span className="cp-cost__track">
            <i className="cp-cost__bar"></i>
          </span>
          <span className="cp-cost__fig" data-cost="Ultra">{`${money(quote.ultraMonthly)}/mo`}</span>
          <span className="cp-cost__x" aria-hidden="true"></span>
        </div>
      </div>
      {quote.others.map((p) => (
        <div className="cp-cost" key={p.name}>
          <p className="cp-cost__name">{p.name}</p>
          <div className="cp-cost__line">
            <span className="cp-cost__track"></span>
            <span className="cp-cost__fig" data-cost={p.name}>{`${money(p.monthly)}/mo`}</span>
            <span className="cp-cost__x">{p.multiple}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
