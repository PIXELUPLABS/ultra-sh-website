import { BenchmarkRow } from "@/components/sections/benchmark-row";
import { SplitHeading } from "@/components/ui/split-heading";
import { PERF, PERF_ROWS } from "../data";
import { SectionHead } from "./section-head";

/** 02 · Performance: the head (headline | its text), then three points beside the benchmark, each bar
    ending in its price an hour and rolling out as it scrolls in (Figma 3213:9718). */
export function PerformanceSection() {
  return (
    <section className="hv-section hv-perf" id="performance" aria-labelledby="perf-title" data-perf="">
      <SectionHead
        className="hv-head--tall hv-head--perf"
        title={
          <SplitHeading id="perf-title" className="split-display hv-title" indent>
            {PERF.title}
            <br />
            <span className="split-dim">{PERF.dim}</span>
          </SplitHeading>
        }
        text={PERF.text}
      />
      <div className="hv-row">
        {/* a glyph glow follows the cursor over each point, as on the first home page's plans (lib/effects/glyph-hover.ts) */}
        <ol className="hv-perf__points" data-glyph-hover="#ffffff" data-glyph-follow="0.08">
          {PERF.points.map((p) => (
            <li className="hv-perf__point" key={p.code[1]}>
              {/* "01  /  CPU": its parts decode in (the decode would collapse the design's double spaces, so the
                  gaps are drawn in CSS) */}
              <p className="hv-perf__code" aria-label={`${p.code[0]} / ${p.code[1]}`}>
                <span data-scramble-text="">{p.code[0]}</span>
                <span aria-hidden="true">/</span>
                <span data-scramble-text="">{p.code[1]}</span>
              </p>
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
