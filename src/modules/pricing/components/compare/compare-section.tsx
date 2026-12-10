import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { COMPARE_COPY, COMPARE_GROUPS, COMPARE_PLANS, type CompareCell } from "../../data/pricing";

function Cell({ cell }: { cell: CompareCell }) {
  // Figma's boxed marks (icon/check and icon/dash, light tone): included, and none
  if (cell === true) return <img src={img("pricing/check-box-light.svg")} alt="Included" width={20} height={20} loading="lazy" />;
  if (cell === null) return <img src={img("pricing/dash-box-light.svg")} alt="None" width={20} height={20} loading="lazy" />;
  return <>{cell}</>;
}

/** 03 · Compare plans (cream): the six plans side by side, grouped rows, then a note. */
export function CompareSection() {
  return (
    <section className="inner-section pr-light pr-compare" id="compare" aria-labelledby="compare-title">
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={COMPARE_COPY.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{COMPARE_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="compare-title" className="split-display split-display--long pr-title" indent>
          One powerful sandbox <span className="split-dim pr-dim">with six flexible plans</span>
        </SplitHeading>
      </SplitHead>
      <div className="pr-compare__wrap">
        <table className="pr-compare__table">
          <thead>
            <tr>
              <th scope="col" className="pr-compare__corner">
                {COMPARE_COPY.planLabel}
              </th>
              {COMPARE_PLANS.map((p) => (
                <th scope="col" key={p.name}>
                  <span className="pr-compare__plan">{p.name}</span>
                  <span className="pr-compare__price">
                    {p.price.split(" / ")[0]}
                    <span className="pr-compare__per">
                      {" / "}
                      {p.price.split(" / ")[1]}
                    </span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {COMPARE_GROUPS.map((g) => (
            <tbody key={g.title}>
              <tr className="pr-compare__group">
                <th scope="rowgroup" colSpan={7}>
                  {g.title}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.cells.map((c, i) => (
                    <td key={i} className={cx(c === null && "is-none")}>
                      <Cell cell={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="pr-compare__note">{COMPARE_COPY.note}</p>
    </section>
  );
}
