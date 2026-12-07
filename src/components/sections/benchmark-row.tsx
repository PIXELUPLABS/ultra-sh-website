import { cssVars } from "@/lib/utils/css-vars";
import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";

export interface BenchmarkRowData {
  name: string;
  /** runs per second */
  score: string;
  /** bar length: the fill's share of the track (0–1) */
  to: number;
  /** the fan handle riding the end of the bar */
  fan: { src: string; size: number };
  ultra?: boolean;
}

/** A provider's bar: the fill reaches its score with the fan handle on its end (the home page rolls it out). */
export function BenchmarkRow({ name, score, to, fan, ultra }: BenchmarkRowData) {
  return (
    <li className={cx("prow", ultra && "prow--ultra")} style={cssVars({ "--to": to })}>
      <p className="prow__name">{name}</p>
      <div className="prow__bar">
        <span className="prow__track"></span>
        <span className="prow__fill"></span>
        <span className="prow__fan">
          <img src={img(fan.src)} alt="" loading="lazy" width={fan.size} height={fan.size} />
        </span>
      </div>
      <p className="prow__val" data-val={score}>{`${score}/s`}</p>
    </li>
  );
}
