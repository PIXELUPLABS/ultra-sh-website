import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { cssVars } from "@/lib/utils/css-vars";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { route } from "@/lib/utils/route";
import { PRICE_ROWS, PRICES_COPY } from "../../data/prices";

/** 05 · Compare prices (cream): the same 2 vCPU · 4 GB sandbox at nine providers. */
export function PricesSection() {
  const [provider, hourly, monthly, compared] = PRICES_COPY.columns;
  return (
    <section
      className="inner-section hp-light hp-prices"
      id="prices"
      aria-labelledby="prices-title"
    >
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={PRICES_COPY.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{PRICES_COPY.text}</p>
          </>
        }
      >
        <SplitHeading
          id="prices-title"
          className="split-display hp-title"
          indent
        >
          The same sandbox.{" "}
          <span className="split-dim">A tenth of the price</span>
        </SplitHeading>
      </SplitHead>
      <div className="hp-row">
        <div className="hp-lead">
          <div className="hp-prices__fig">
            <p className="hp-mono-label">{PRICES_COPY.label}</p>
            <p className="hp-figure">{PRICES_COPY.figure}</p>
            <p className="hp-prices__per">{PRICES_COPY.per}</p>
          </div>
          <div className="hp-prices__foot">
            <p className="hp-text">{PRICES_COPY.median}</p>
            <ScrambleButton
              variant="black"
              href={route(PRICES_COPY.cta.href)}
              label={PRICES_COPY.cta.label}
              className="hp-btn-full"
            />
          </div>
        </div>
        <div className="hp-prices__panel">
          <div className="hp-prices__scroll">
            <table className="hp-prices__table">
              <thead>
                <tr>
                  <th scope="col">{provider}</th>
                  <th scope="col">{hourly}</th>
                  <th scope="col">{monthly}</th>
                  <th scope="col">
                    <span className="sr-only">Relative cost</span>
                  </th>
                  <th scope="col">{compared}</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_ROWS.map((r, i) => (
                  <tr key={r.name} className={cx(r.ultra && "is-ultra")}>
                    <th scope="row">
                      <span className="hp-prices__provider">
                        <img src={img(r.logo)} alt="" width={20} height={20} loading="lazy" />
                        {r.name}
                      </span>
                    </th>
                    <td>{r.hourly}</td>
                    <td>{r.monthly}</td>
                    <td aria-hidden="true">
                      <span
                        className="hp-prices__bar"
                        style={cssVars({ "--b": r.bar / 194, "--i": i })}
                      ></span>
                    </td>
                    <td>{r.times}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
