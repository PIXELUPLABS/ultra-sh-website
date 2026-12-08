import { BenchmarkRow } from "@/components/sections/benchmark-row";
import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { route } from "@/lib/utils/route";
import { PERF_COPY, PERF_ROWS } from "../../data/performance";

/** 02 · CPU performance (cream): the benchmark, one bar per provider with its fan handle; the bars roll out as the chart scrolls in (lib/effects/benchmark-chart.ts). */
export function PerformanceSection() {
  return (
    <section className="inner-section cp-light cp-perf" aria-labelledby="perf-title" data-perf="">
      <SplitHead light lead={<Eyebrow label={PERF_COPY.eyebrow} bracket="olive" dark plain />}>
        <SplitHeading id="perf-title" className="split-display cp-title" indent="2.7em">
          Cheap VMs do what they’re Told. <span className="cp-dim cp-dim--perf">NOT more.</span>
        </SplitHeading>
      </SplitHead>
      <div className="cp-row">
        <div className="cp-lead">
          <p className="cp-mono">
            {PERF_COPY.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <div className="cp-perf__foot">
            <p className="cp-text">{PERF_COPY.note}</p>
            <ScrambleButton variant="ink" size="sm" href={route(PERF_COPY.learnMore.href)} label={PERF_COPY.learnMore.label} srContext={PERF_COPY.learnMore.context} className="cp-btn" />
          </div>
        </div>
        <ol className="cp-perf__chart" aria-label="V8 Web Tooling Benchmark, runs per second by provider" data-perf-chart="">
          {PERF_ROWS.map((row) => (
            <BenchmarkRow key={row.name} {...row} />
          ))}
        </ol>
      </div>
    </section>
  );
}
