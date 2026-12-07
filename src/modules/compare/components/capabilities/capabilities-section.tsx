import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";
import { CAPABILITIES_COPY, CAPABILITY_PROVIDERS, CAPABILITY_ROWS, type Cell } from "../../data/capabilities";

function CellContent({ cell, ultra }: { cell: Cell; ultra: boolean }) {
  if (cell === "yes") return <img src={img(`compare/check-${ultra ? "lime" : "white"}.svg`)} alt="Yes" width={20} height={20} loading="lazy" />;
  if (cell === "no") return <img src={img("compare/dash.svg")} alt="No" width={20} height={20} loading="lazy" />;
  if ("price" in cell) return <span className="cp-cap__price">{cell.price}</span>;
  return <span className="cp-cap__note">{cell.note}</span>;
}

/** 04 · Capabilities (black, between cream notches): what each sandbox includes, Ultra's column in lime. */
export function CapabilitiesSection() {
  return (
    <section className="inner-section cp-cap" aria-labelledby="cap-title">
      <Notch src="notch-problem.svg" position="tl" />
      <Notch src="notch-problem.svg" position="bl" />
      <SplitHead
        lead={
          <>
            <Eyebrow label={CAPABILITIES_COPY.eyebrow} bracket="lime" />
            <p className="split-head__text">{CAPABILITIES_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="cap-title" className="split-display cp-title" indent>
          Everything You Get
          <br />
          <span className="split-dim">Inside the Box.</span>
        </SplitHeading>
      </SplitHead>
      <div className="cp-cap__wrap">
        <table className="cp-cap__table">
          <colgroup>
            <col className="cp-cap__col-feature" />
            <col span={CAPABILITY_PROVIDERS.length} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="cp-cap__feature">{CAPABILITIES_COPY.feature}</th>
              {CAPABILITY_PROVIDERS.map((p, i) => (
                <th scope="col" key={p} className={cx(i === 0 && "is-ultra")}>
                  {p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CAPABILITY_ROWS.map((row) => (
              <tr key={row.feature}>
                <th scope="row">{row.feature}</th>
                {row.cells.map((cell, i) => (
                  <td key={CAPABILITY_PROVIDERS[i]} className={cx(i === 0 && "is-ultra")}>
                    <CellContent cell={cell} ultra={i === 0} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cp-cap__note-line">{CAPABILITIES_COPY.note}</p>
    </section>
  );
}
