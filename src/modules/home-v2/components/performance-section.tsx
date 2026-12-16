import { BenchmarkRow } from "@/components/sections/benchmark-row";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { PERF, PERF_ROWS } from "../data";

/** 02 · Performance: the head (headline beside its text), then three points beside the benchmark, each bar
    ending in its price an hour and rolling out as it scrolls in (Figma 3213:9718). */
export function PerformanceSection() {
  return (
    <section className="hv-section hv-perf" id="performance" aria-labelledby="perf-title" data-perf="">
      <div className="hv-perf__head">
        <Eyebrow label={PERF.eyebrow} bracket="lime" />
        <div className="hv-perf__head-row">
          <SplitHeading id="perf-title" className="split-display hv-perf__heading" indent>
            {PERF.title}
            <br />
            <span className="split-dim">{PERF.dim}</span>
          </SplitHeading>
          <p className="hv-perf__intro" data-reveal="">
            {PERF.text}
          </p>
        </div>
      </div>
      <div className="hv-row">
        <ol className="hv-perf__points">
          {PERF.points.map((p) => (
            <li className="hv-perf__point" key={p.code}>
              <p className="hv-perf__code">{p.code}</p>
              <div className="hv-perf__copy">
                <h3 className="hv-perf__title">{p.title}</h3>
                <p className="hv-perf__text">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <ol className="hv-perf__chart" aria-label="CPU benchmark, single-core speed: each provider's bar and its price an hour" data-perf-chart="">
          {PERF_ROWS.map((row) => (
            <BenchmarkRow key={row.name} {...row} />
          ))}
        </ol>
      </div>
    </section>
  );
}
