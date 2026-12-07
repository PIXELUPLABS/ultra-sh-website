import { cssVars } from "@/lib/utils/css-vars";
import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";
import type { PerfRow } from "../../data/performance";

/** A provider's bar: the fill grows to its score with the fan handle rolling on its end. */
export function PerformanceRow({ name, score, to, fan, ultra }: PerfRow) {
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
