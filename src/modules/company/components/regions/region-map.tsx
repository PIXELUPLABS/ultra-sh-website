import type { CSSProperties } from "react";
import { img } from "@/lib/utils/asset";
import { cx } from "@/lib/utils/cx";
import type { Region } from "../../data/regions";

const px = (v: number) => `${v / 10}rem`;

/**
 * The region's piece of the dotted world map, crosshairs on its main city, and each city's marker and code.
 * Hovering the map reads out the latitude and longitude under the pointer at its bottom right
 * (effects/map-coords.ts).
 */
export function RegionMap({ region }: { region: Region }) {
  return (
    <div className="co-map" aria-hidden="true" data-map-x={region.map.x} data-map-y={region.map.y}>
      <img className="co-map__dots" src={img("company/region-map.svg")} alt="" width={863.36} height={373.44} style={{ left: px(region.map.x), top: px(region.map.y) }} loading="lazy" />
      <span className="co-map__line co-map__line--h" style={{ top: px(region.cross.y) }}></span>
      <span className="co-map__line co-map__line--v" style={{ left: px(region.cross.x) }}></span>
      {region.markers.map((m) => (
        <span key={m.code} className={cx("co-map__marker", m.main && "is-main")} style={{ "--mx": px(m.x), "--my": px(m.y) } as CSSProperties}></span>
      ))}
      {region.markers.map((m) => (
        <span key={`${m.code}-label`} className={cx("co-map__code", m.main && "is-main")} style={{ left: px(m.lx), top: px(m.ly) }}>
          {m.code}
        </span>
      ))}
      <span className="co-map__coords" data-map-coords=""></span>
    </div>
  );
}
