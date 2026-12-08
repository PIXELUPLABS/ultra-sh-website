import { Fragment } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { BenchmarkRow } from "@/components/sections/benchmark-row";
import { PERF_CAPTION, PERF_NOTE, PERF_ROWS } from "../../data/performance";
import { LightSectionHead } from "../light-section/light-section-head";

/** 04 · CPU performance: the benchmark chart, played when it scrolls into view (effects/performance/performance-chart.ts). */
export function PerformanceSection() {
  return (
    <section className="lsec perf" id="performance" data-perf="">
      <LightSectionHead eyebrow={<Eyebrow label="CPU Performance" bracket="olive" dark />} alignRight>
        <SplitHeading className="display display--ink perf__title">
          Competitive<br />
          <span className="dim">CPU speed.</span>
        </SplitHeading>
      </LightSectionHead>
      <div className="lsec__band">
        <div className="lsec__side lsec__side--split">
          <p className="lsec__cap" data-scramble-text="">
            {PERF_CAPTION.map((line, i) => (
              <Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </p>
          <div className="perf__foot">
            <p className="perf__note">{PERF_NOTE}</p>
            <ScrambleButton variant="ink" size="sm" label="Replay" data-perf-replay="" />
          </div>
        </div>
        {/* bar length = runs per second against a 30.06/s → 85% scale; the fan handle rides the end of each fill */}
        <ol className="perf__chart" aria-label="V8 Web Tooling Benchmark, runs per second by provider">
          {PERF_ROWS.map((row) => (
            <BenchmarkRow key={row.name} {...row} />
          ))}
        </ol>
      </div>
    </section>
  );
}
