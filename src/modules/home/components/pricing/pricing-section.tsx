import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { BILLING, PLANS, PRICING_COPY, SIZES } from "../../data/pricing";

/** 06 · Pricing (black, between cream notches): sandbox sizes, plans (a glyph glow follows the cursor over each,
 * effects/glyph-hover.ts), and how billing works. */
export function PricingSection() {
  const { example } = PRICING_COPY;
  return (
    <section className="inner-section hp-pricing" id="pricing" aria-labelledby="pricing-title">
      <Notch src="notch-problem.svg" position="tl" />
      <Notch src="notch-problem.svg" position="bl" />
      <SplitHead
        lead={
          <>
            <Eyebrow label={PRICING_COPY.eyebrow} bracket="lime" />
            <p className="split-head__text">{PRICING_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="pricing-title" className="split-display hp-title" indent>
          Only Pay for What You <span className="split-dim split-dim--grey">Actually Use</span>
        </SplitHeading>
      </SplitHead>

      <div className="hp-row hp-row--dark">
        <div className="hp-lead hp-lead--top">
          <Eyebrow label={PRICING_COPY.sizes} bracket="lime" />
        </div>
        <div className="hp-sizes">
          <table className="hp-sizes__table">
            <thead>
              <tr>
                {PRICING_COPY.sizeColumns.map((c) => (
                  <th scope="col" key={c}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIZES.map((s) => (
                <tr key={s.vcpu}>
                  <td>{s.vcpu}</td>
                  <td>{s.memory}</td>
                  <td>{s.disk}</td>
                  <td className="hp-sizes__price">{s.hourly}</td>
                  <td>{s.monthly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="hp-row hp-row--dark">
        <div className="hp-lead hp-lead--top">
          <Eyebrow label={PRICING_COPY.plans} bracket="lime" />
        </div>
        <div className="hp-plans">
          <ul className="hp-plans__list" data-glyph-hover="#ffffff" data-glyph-follow="0.08">
            {PLANS.map((p) => (
              <li className="hp-plan" key={p.name}>
                <div className="hp-plan__top">
                  <p className="hp-plan__name">{p.name}</p>
                  <p className="hp-plan__price">
                    {p.from && <span className="hp-plan__from">From</span>}
                    <b>{p.price}</b>
                    <span>/ month</span>
                  </p>
                </div>
                {p.details && (
                  <dl className="hp-plan__details">
                    {p.details.map((d) => (
                      <div key={d.label}>
                        <dt>{d.label}</dt>
                        <dd>{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {p.tiers && (
                  <table className="hp-plan__tiers">
                    <thead>
                      <tr>
                        {p.tiers.columns.map((c) => (
                          <th scope="col" key={c}>
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {p.tiers.rows.map((r) => (
                        <tr key={r[0]}>
                          {r.map((v, i) => (
                            <td key={i}>{v}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </li>
            ))}
          </ul>
          <p className="hp-plans__note">{PRICING_COPY.plansNote}</p>
        </div>
      </div>

      <div className="hp-row hp-row--dark">
        <div className="hp-lead hp-lead--top">
          <Eyebrow label={PRICING_COPY.billing} bracket="lime" />
        </div>
        <ul className="hp-billing">
          {BILLING.map((b) => (
            <li key={b}>
              <img className="hp-billing__icon" src={img("home/bullet-layers.svg")} alt="" width={11.69} height={13.07} />
              {b}
            </li>
          ))}
        </ul>
        <div className="hp-example">
          <div className="hp-example__top">
            <p className="hp-example__label">{example.label}</p>
            <p className="hp-figure hp-figure--light">{example.figure}</p>
            <p className="hp-example__text">{example.text}</p>
          </div>
          <ScrambleButton variant="lime" href={route(example.cta.href)} label={example.cta.label} className="hp-btn-full" />
        </div>
      </div>
    </section>
  );
}
