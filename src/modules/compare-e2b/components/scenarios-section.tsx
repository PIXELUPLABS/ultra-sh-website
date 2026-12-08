import { PatternArt } from "@/components/sections/pattern-art";
import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { SCENARIOS } from "../data/e2b";

/** 06 · Pricing (black, after the benchmark): four workloads' monthly bills on each. */
export function ScenariosSection() {
  return (
    <section className="inner-section ve-dark ve-scen" aria-labelledby="ve-scen-title">
      <SplitHead
        art={<PatternArt live />}
        lead={
          <>
            <Eyebrow label={SCENARIOS.eyebrow} bracket="lime" />
            <p className="split-head__text">{SCENARIOS.text}</p>
          </>
        }
      >
        <SplitHeading id="ve-scen-title" className="split-display ve-title" indent>
          What you pay across
          <br />
          <span className="split-dim">in four scenarios.</span>
        </SplitHeading>
      </SplitHead>
      <div className="ve-table-frame">
        <table className="ve-table ve-table--scen">
          <colgroup>
            <col className="ve-table__first" />
            <col className="ve-table__mid" />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="ve-mono">Scenario</th>
              <th scope="col" className="ve-table__ours">Ultra, a month</th>
              <th scope="col">E2B, a month</th>
            </tr>
          </thead>
          <tbody>
            {SCENARIOS.rows.map((r) => (
              <tr key={r.name} data-card="">
                <th scope="row">{r.name}</th>
                <td className="ve-table__ours">
                  <b data-figure="">{r.ultra}</b>
                </td>
                <td>
                  <b data-figure="">{r.e2b}</b>
                  {r.note && <span className="ve-mono">{r.note}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
