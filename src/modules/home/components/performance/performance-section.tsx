import { BenchmarkRow } from "@/components/sections/benchmark-row";
import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { PERF_COPY, PERF_ROWS } from "../../data/performance";

/** 02 · Performance: the single-core benchmark, its bars rolling out as the chart scrolls in (effects/performance). */
export function PerformanceSection() {
  return (
    <section className="inner-section hp-perf" id="performance" aria-labelledby="perf-title" data-perf="">
      <SplitHead
        lead={
          <>
            <Eyebrow label={PERF_COPY.eyebrow} bracket="lime" />
            <p className="split-head__text">{PERF_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="perf-title" className="split-display hp-title" indent="2.6em">
          The fastest sandboxes <span className="split-dim">for AI agents.</span>
        </SplitHeading>
      </SplitHead>
      <div className="hp-row hp-row--dark">
        <div className="hp-lead">
          <p className="hp-mono-lines hp-mono-lines--dim">
            {PERF_COPY.caption.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <ul className="hp-legend">
            {PERF_COPY.legend.map((l, i) => (
              <li key={l} className={i === 0 ? "is-ultra" : undefined}>
                {l}
              </li>
            ))}
          </ul>
        </div>
        <ol className="hp-perf__chart" aria-label="CPU benchmark, single-core speed: providers ranked" data-perf-chart="">
          {PERF_ROWS.map((row) => (
            <BenchmarkRow key={row.name} {...row} />
          ))}
        </ol>
      </div>
    </section>
  );
}
