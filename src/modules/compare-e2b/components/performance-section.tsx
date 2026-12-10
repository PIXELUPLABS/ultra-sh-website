import type { CSSProperties } from "react";
import { PatternArt } from "@/components/sections/pattern-art";
import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import { PERFORMANCE } from "../data/e2b";

/** 05 · Performance (black, under a cream notch): the benchmark's runs per second, the bars rolling out as they scroll in. */
export function PerformanceSection() {
  return (
    <section className="inner-section ve-dark ve-perf" aria-labelledby="ve-perf-title">
      <Notch src="notch-problem.svg" position="tl" />
      <SplitHead
        art={<PatternArt raise={8.4} live />}
        lead={
          <>
            <Eyebrow label={PERFORMANCE.eyebrow} bracket="lime" />
            <p className="split-head__text">{PERFORMANCE.text}</p>
          </>
        }
      >
        <SplitHeading id="ve-perf-title" className="split-display split-display--long ve-title" indent>
          Same Test Conditions,
          <br />
          <span className="split-dim">With same Sizing</span>
        </SplitHeading>
      </SplitHead>
      <div className="ve-row ve-perf__row">
        <div className="ve-lead">
          <p className="ve-mono" data-scramble-text="">{PERFORMANCE.label}</p>
          <p className="ve-mono ve-perf__note">{PERFORMANCE.note}</p>
        </div>
        <div className="ve-pair">
          {PERFORMANCE.runs.map((r) => (
            <div className={cx("ve-run", r.ours && "ve-run--ours")} key={r.name} data-card="">
              <p className="ve-mono ve-icon-label">
                <img src={img("home/node-dark.svg")} alt="" width={25.32} height={25.32} />
                <span>{r.name}</span>
              </p>
              <div className="ve-run__body">
                <p className="ve-run__figure">
                  <b data-figure="">{r.figure}</b>
                  <span className="ve-mono">runs/s</span>
                </p>
                <span className="ve-run__bar" aria-hidden="true">
                  <span data-run-bar="" style={{ "--share": r.share } as CSSProperties}></span>
                </span>
                <p className="ve-mono">{r.rank}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
