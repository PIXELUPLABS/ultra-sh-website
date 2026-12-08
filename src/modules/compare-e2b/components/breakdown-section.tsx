import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { BREAKDOWN } from "../data/e2b";

/** 04 · Key features (cream): the two side by side, feature by feature; the Ultra column tinted lime. */
export function BreakdownSection() {
  return (
    <section className="inner-section ve-light ve-breakdown" aria-labelledby="ve-breakdown-title">
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={BREAKDOWN.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{BREAKDOWN.text}</p>
          </>
        }
      >
        <SplitHeading id="ve-breakdown-title" className="split-display ve-title" indent>
          Detailed Breakdown
          <br />
          <span className="split-dim">of Every Feature</span>
        </SplitHeading>
      </SplitHead>
      <div className="ve-table-frame ve-table-frame--light">
        <table className="ve-table ve-table--features">
          <colgroup>
            <col className="ve-table__first" />
            <col className="ve-table__mid" />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="ve-mono">Feature</th>
              <th scope="col" className="ve-table__ours">Ultra</th>
              <th scope="col">E2B</th>
            </tr>
          </thead>
          <tbody>
            {BREAKDOWN.rows.map(([feature, ultra, e2b]) => (
              <tr key={feature}>
                <th scope="row">{feature}</th>
                <td className="ve-table__ours">{ultra}</td>
                <td>{e2b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
