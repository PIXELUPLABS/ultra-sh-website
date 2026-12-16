import { cssVars } from "@/lib/utils/css-vars";
import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";

export interface BenchmarkRowData {
  name: string;
  /** runs per second (or a rank: "#1") */
  score: string;
  /** after the score: "/s" unless given ("" for a rank) */
  unit?: string;
  /** bar length: the fill's share of the track (0–1) */
  to: number;
  /** the fan handle riding the end of the bar */
  fan: { src: string; size: number };
  ultra?: boolean;
  /** the provider's mark before its name (public/assets/img/…), when given */
  logo?: string;
}

/** A provider's bar: the fill reaches its score with the fan handle on its end (the home page rolls it out). */
export function BenchmarkRow({ name, score, unit = "/s", to, fan, ultra, logo }: BenchmarkRowData) {
  return (
    <li className={cx("prow", ultra && "prow--ultra")} style={cssVars({ "--to": to })}>
      <p className="prow__name">
        {logo && <img className="prow__logo" src={img(logo)} alt="" width={20} height={20} loading="lazy" />}
        {name}
      </p>
      <div className="prow__bar">
        <span className="prow__track"></span>
        <span className="prow__fill"></span>
        <span className="prow__fan">
          <img src={img(fan.src)} alt="" loading="lazy" width={fan.size} height={fan.size} />
        </span>
      </div>
      <p className="prow__val" data-val={score} data-unit={unit}>{`${score}${unit}`}</p>
    </li>
  );
}
