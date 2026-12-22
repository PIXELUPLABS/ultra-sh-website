import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { cssVars } from "@/lib/utils/css-vars";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { BILLING, COMPARE, PLANS, PRICE_ROWS } from "../data";
import { SectionHead } from "./section-head";

const SEGMENTS = PLANS.items.map((_, i) => i);

/** A value of the figure beside the table: per hour as drawn, its monthly reading kept for the switch (effects.ts: initPriceSwitch). */
function Value({ name, className }: { name: "title" | "figure" | "per" | "text" | "median"; className?: string }) {
  const [hour, month] = COMPARE.views;
  return (
    <span className={className} data-price-value={name} data-hour={hour[name]} data-month={month[name]}>
      {hour[name]}
    </span>
  );
}

/** 04 · Pricing (cream): the price table beside Ultra.sh's own price, how billing works, and the plans (Figma 3549:926). */
export function CompareSection() {
  return (
    <section className="hv-section hv-cmp hp-light" id="compare" aria-labelledby="cmp-title">
      <SectionHead
        light
        className="hv-head--perf"
        title={
          <SplitHeading id="cmp-title" className="split-display hv-title" indent>
            {COMPARE.title}
            <br />
            <span className="split-dim">{COMPARE.dim}</span>
          </SplitHeading>
        }
        text={COMPARE.text}
      />
      <div data-price-switch="">
        <div className="hv-row hv-row--light">
          <div className="hv-cmp__side hv-cmp__side--label">
            <Eyebrow label={COMPARE.eyebrow} bracket="dark" dark />
          </div>
          <div className="hv-cmp__bar-row">
            <p className="hv-cmp__label">{COMPARE.spec}</p>
            <div className="hv-cmp__switch" role="group" aria-label="Show Ultra.sh’s price">
              {COMPARE.views.map((v, i) => (
                <button key={v.label} type="button" aria-pressed={i === 0} data-price-view={i}>
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="hv-row hv-row--light">
          <div className="hv-cmp__side hv-cmp__own">
            <div className="hv-cmp__own-top" aria-live="polite">
              <p className="hv-cmp__label">
                <Value name="title" />
              </p>
              <p className="hv-cmp__figure">
                <Value name="figure" /> <Value name="per" className="hv-cmp__per" />
              </p>
              <p className="hv-cmp__own-text">
                <Value name="text" />
              </p>
            </div>
            <p className="hv-cmp__median">
              <span className="hv-cmp__label">{COMPARE.medianLabel}</span>
              <Value name="median" className="hv-cmp__median-value" />
            </p>
          </div>
          <div className="hv-cmp__scroll">
            <table className="hv-cmp__table" data-price-bars="">
              {/* the columns as drawn: 220 (with the row's 16px padding), 120, 200 and the bar's 16px in from it, the multiple */}
              <colgroup>
                <col className="hv-cmp__col-name" />
                <col className="hv-cmp__col-hour" />
                <col className="hv-cmp__col-month" />
                <col />
                <col className="hv-cmp__col-times" />
              </colgroup>
              <thead>
                <tr>
                  {COMPARE.columns.map((c, i) => (
                    <th key={c} scope="col" colSpan={i === 3 ? 2 : undefined}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRICE_ROWS.map((r, i) => (
                  <tr key={r.name} className={cx(r.ultra && "is-ultra")}>
                    <th scope="row">{r.name}</th>
                    <td>{r.hourly}</td>
                    <td>{r.monthly}</td>
                    <td>
                      <span className="hv-cmp__bar" style={cssVars({ "--b": r.bar / 398, "--i": i })}></span>
                    </td>
                    <td>
                      <span className="hv-cmp__times">{r.times}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="hv-row hv-row--light">
          <div className="hv-cmp__side hv-cmp__side--label">
            <Eyebrow label={COMPARE.checkedLabel} bracket="dark" dark />
          </div>
          <p className="hv-cmp__note">{COMPARE.checkedNote}</p>
        </div>
      </div>
      <div className="hv-row hv-row--light hv-bill">
        <div className="hv-cmp__side hv-bill__side">
          <Eyebrow label={BILLING.eyebrow} bracket="dark" dark />
        </div>
        {/* a lime wave rises in the hovered card, as in the first home page's cream cards (lib/effects/card-wave.ts) */}
        <div className="hv-bill__wave-row" data-wave-row="">
          <canvas className="hv-bill__wave" data-wave="" aria-hidden="true"></canvas>
          <ul className="hv-bill__points">
            {BILLING.points.map((p) => (
              <li key={p.icon} data-wave-tile="">
                <img src={img(`home-v2/bill-${p.icon}.svg`)} alt="" width={28} height={31} loading="lazy" />
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="hv-row hv-row--light hv-plans">
        <div className="hv-cmp__side hv-plans__side">
          <Eyebrow label={PLANS.eyebrow} bracket="dark" dark />
          <p>{PLANS.text}</p>
          <p className="hv-plans__note">{PLANS.note}</p>
        </div>
        <ul className="hv-plans__list">
          {PLANS.items.map((p, i) => (
            <li className={cx("hv-plan", "featured" in p && "is-featured")} key={p.price}>
              <p className="hv-plan__name">{p.name}</p>
              <div>
                <p className="hv-plan__price">{p.price}</p>
                <p className="hv-plan__per">{PLANS.per}</p>
              </div>
              <div className="hv-plan__foot">
                <span className="hv-plan__meter" aria-hidden="true">
                  {SEGMENTS.map((n) => (
                    <i key={n} className={cx(n <= i && "is-on")}></i>
                  ))}
                </span>
                <p className="hv-plan__count">
                  {p.sandboxes} {PLANS.atOnce}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
