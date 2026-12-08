import { img } from "@/lib/utils/asset";
import type { Stat } from "../../data/stats";

/** One figure in the numbers grid; a glyph glow follows the cursor over it (effects/stats/stats-glow.ts). */
export function StatCard({ value, caption, sub }: Stat) {
  return (
    <div className="stat">
      <img className="stat__icon" src={img("stat-icon.svg")} alt="" loading="lazy" width={25.3203} height={25.3203} />
      <p className="stat__value" data-scramble-text="">
        {value}
      </p>
      <div className="stat__cap">
        <p data-scramble-text="">{caption}</p>
        <p className="stat__sub" data-scramble-text="">
          {sub}
        </p>
      </div>
    </div>
  );
}
