import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { cx } from "@/lib/utils/cx";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { CAPABILITIES_COPY, CAPABILITY_PROVIDERS, CAPABILITY_ROWS, type Cell } from "../../data/capabilities";

/** the table's marks, in the hex style of the home and pricing pages' (a check, or a dash for none) */
function HexMark({ on }: { on: boolean }) {
  return (
    <svg className={cx("cp-hex", !on && "is-none")} viewBox="0 0 23 26" fill="none" role="img" aria-label={on ? "Yes" : "No"}>
      <path d="M11.5.5l11 6.33v11.82l-11 6.33-11-6.33V6.83L11.5.5Z" stroke="currentColor" strokeLinejoin="round" className="cp-hex__frame" />
      {on ? (
        <path d="M10.42 14.46l4.98-4.98.77.77-5.75 5.74-3.45-3.45.77-.76 2.68 2.68Z" fill="currentColor" />
      ) : (
        <path d="M7.71 12.2v1.08h7.58V12.2H7.71Z" fill="currentColor" className="cp-hex__dash" />
      )}
    </svg>
  );
}

function CellContent({ cell }: { cell: Cell }) {
  if (cell === "yes") return <HexMark on />;
  if (cell === "no") return <HexMark on={false} />;
  if ("price" in cell) return <span className="cp-cap__price">{cell.price}</span>;
  return <span className="cp-cap__note">{cell.note}</span>;
}

/** 04 · Capabilities (black, between cream corners): what each sandbox includes, Ultra's column in lime. */
export function CapabilitiesSection() {
  return (
    <section className="hv-section cp-cap" aria-labelledby="cap-title">
      <div className="cp-notch cp-notch--tl" aria-hidden="true">
        <Notch src="notch-problem.svg" position="tl" />
      </div>
      <SectionHead
        className="hv-head--tall cp-head"
        title={
          <SplitHeading id="cap-title" className="split-display hv-title" indent>
            Everything You Get
            <br />
            <span className="split-dim">Inside the Box</span>
          </SplitHeading>
        }
        text={CAPABILITIES_COPY.text}
      />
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
                    <CellContent cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cp-cap__note-line">{CAPABILITIES_COPY.note}</p>
      <div className="cp-notch cp-notch--bl" data-notch-slide="" aria-hidden="true">
        <Notch src="notch-problem.svg" position="bl" />
      </div>
    </section>
  );
}
