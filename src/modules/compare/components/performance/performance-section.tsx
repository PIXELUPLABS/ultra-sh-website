import { BenchmarkRow } from "@/components/sections/benchmark-row";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { route } from "@/lib/utils/route";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { PERF_COPY, PERF_ROWS } from "../../data/performance";

/** 02 · CPU performance (cream): the head, then the benchmark beside its notes and how it was measured, one bar
    per provider with its fan handle; the bars roll out as the chart scrolls in (lib/effects/benchmark-chart.ts). */
export function PerformanceSection() {
  return (
    <section className="hv-section cp-light cp-perf" aria-labelledby="perf-title" data-perf="">
      <SectionHead
        light
        className="cp-head cp-head--light"
        title={
          <SplitHeading id="perf-title" className="split-display hv-title" indent>
            Cheap VMs do what
            <br />
            they’re Told. <span className="split-dim">NOT more.</span>
          </SplitHeading>
        }
        text={PERF_COPY.text}
      />
      <div className="hv-row hv-row--light">
        <div className="cp-lead">
          <p className="cp-mono">
            {PERF_COPY.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <div className="cp-lead__foot">
            <p className="cp-text">{PERF_COPY.note}</p>
            <ScrambleButton variant="ink" href={route(PERF_COPY.learnMore.href)} label={PERF_COPY.learnMore.label} srContext={PERF_COPY.learnMore.context} className="cp-btn" />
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
