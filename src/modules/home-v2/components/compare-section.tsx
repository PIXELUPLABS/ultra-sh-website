import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { cssVars } from "@/lib/utils/css-vars";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { route } from "@/lib/utils/route";
import { COMPARE, PRICE_ROWS } from "../data";
import { SectionHead } from "./section-head";

/** 04 · Compare (cream): what every sandbox includes beside the price table, then how the prices were checked (Figma 3213:19221). */
export function CompareSection() {
  const { card } = COMPARE;
  return (
    <section className="hv-section hv-cmp hp-light" id="compare" aria-labelledby="cmp-title">
      <SectionHead
        light
        className="hv-head--perf"
        eyebrow={<Eyebrow label={COMPARE.eyebrow} bracket="olive" dark />}
        title={
          <SplitHeading id="cmp-title" className="split-display hv-title" indent="2.2em">
            {COMPARE.title}
            <br />
            <span className="split-dim">{COMPARE.dim}</span>
          </SplitHeading>
        }
        text={COMPARE.text}
      />
      <div className="hv-row hv-row--light">
        <div className="hv-cmp__side">
          <p className="hv-cmp__label" data-scramble-text="">{COMPARE.includedLabel}</p>
          <ul className="hv-cmp__included">
            {COMPARE.included.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="hv-cmp__main">
          <div className="hv-cmp__scroll">
            <table className="hv-cmp__table" data-price-bars="">
              {/* the columns as drawn: 220, 140 and 170px (the first with the row's 12px padding), the bar, 56px */}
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
                    <th scope="row">
                      <span className="hv-cmp__provider">
                        <img src={img(r.logo)} alt="" width={20} height={20} loading="lazy" />
                        {r.name}
                      </span>
                    </th>
                    <td>{r.hourly}</td>
                    <td>{r.monthly}</td>
                    <td className="hv-cmp__bar-cell">
                      <span className="hv-cmp__bar" style={cssVars({ "--b": r.bar / 416, "--i": i })}></span>
                    </td>
                    <td>{r.times}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="hv-row hv-row--light">
        <div className="hv-cmp__side hv-cmp__side--pad">
          <Eyebrow label={COMPARE.checkedLabel} bracket="dark" dark />
        </div>
        <div className="hv-cmp__checked">
          <div className="hv-cmp__notes">
            <p className="hv-cmp__lead" data-fadein="">{COMPARE.checkedLead}</p>
            <p className="hv-cmp__note" data-fadein="">{COMPARE.checkedNote}</p>
            <ScrambleButton variant="black" href={route(COMPARE.cta.href)} label={COMPARE.cta.label} className="hv-cmp__btn" />
          </div>
          <div className="hv-cmp__card">
            <div className="hv-cmp__card-top">
              <p className="hv-cmp__card-label">
                <span>{card.title}</span>
                <span>{card.spec}</span>
              </p>
              <p className="hv-cmp__card-value">
                <span>{card.figure}</span>
                <span>{card.per}</span>
              </p>
            </div>
            <p className="hv-cmp__card-foot">
              <span>{card.median}</span>
              <span>{card.medianValue}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
