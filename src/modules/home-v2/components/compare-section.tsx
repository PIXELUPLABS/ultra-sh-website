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
/* the included list's icons, in the hex style of the hero's and the features' icons (a 16px line glyph in a 28 × 31
   hexagon): one price for CPU, memory and disk (a chip), no fees (a tag), a thousand at the price of one (layers),
   billed per second (a stopwatch) */
const INCLUDED_GLYPHS = [
  "M5.5 4.5h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1ZM7 7h2v2H7ZM6.5 2v2.5M9.5 2v2.5M6.5 11.5V14M9.5 11.5V14M2 6.5h2.5M2 9.5h2.5M11.5 6.5H14M11.5 9.5H14",
  "M2.4 8.4V3.2a.8.8 0 0 1 .8-.8h5.2l5.2 5.2a.8.8 0 0 1 0 1.1l-5.1 5.1a.8.8 0 0 1-1.1 0ZM5.6 5.6h.01",
  "M8 2.2l5.8 3.1L8 8.4 2.2 5.3ZM2.2 8l5.8 3.1L13.8 8M2.2 10.7l5.8 3.1 5.8-3.1",
  "M8 14.4a5.2 5.2 0 1 0 0-10.4 5.2 5.2 0 0 0 0 10.4ZM8 9.2V6.8M6.4 1.6h3.2M12.2 4.4l1-1",
];

function IncludedIcon({ glyph }: { glyph: string }) {
  return (
    <svg className="hv-cmp__inc-icon" viewBox="0 0 28 31" fill="none" aria-hidden="true">
      <path d="M14 .7l13.3 7.65v14.3L14 30.3.7 22.65V8.35L14 .7Z" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.15" strokeLinejoin="round" />
      <path d={glyph} transform="translate(6 7.5)" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CompareSection() {
  const { card } = COMPARE;
  return (
    <section className="hv-section hv-cmp hp-light" id="compare" aria-labelledby="cmp-title">
      <SectionHead
        light
        className="hv-head--perf"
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
            {COMPARE.included.map((t, i) => (
              <li key={t}>
                <IncludedIcon glyph={INCLUDED_GLYPHS[i]} />
                <span>{t}</span>
              </li>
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
            <p className="hv-cmp__lead">{COMPARE.checkedLead}</p>
            <p className="hv-cmp__note">{COMPARE.checkedNote}</p>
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
