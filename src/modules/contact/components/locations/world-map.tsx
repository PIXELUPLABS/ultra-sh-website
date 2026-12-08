import type { CSSProperties } from "react";
import { img } from "@/lib/utils/asset";
import { CITIES, inPanel } from "../../data/cities";
import { MapAim } from "./map-aim";
import { MapMarker } from "./map-marker";
import { MapReadout } from "./map-readout";

const first = inPanel(CITIES[0]);

/**
 * The map panel: the dotted world map with the five cities, a lime glow and hairlines through the selected
 * city, its latitude at the right edge and longitude at the top, the readout and the legend at the bottom.
 * Everything is placed in the panel's own units (1042 × 579, the design's), so it scales with the panel.
 */
export function WorldMap() {
  return (
    <div className="loc__panel" data-map="" style={{ "--cx": first.x.toFixed(2), "--cy": first.y.toFixed(2) } as CSSProperties}>
      <i className="loc__glow" aria-hidden="true"></i>
      <img className="loc__dots" src={img("contact-world-map.svg")} alt="" width={1392} height={640} loading="lazy" />
      <i className="loc__hair loc__hair--h" aria-hidden="true"></i>
      <i className="loc__hair loc__hair--v" aria-hidden="true"></i>
      <p className="loc__lat" aria-hidden="true" data-map-lat="">
        {CITIES[0].lat}
      </p>
      <p className="loc__lon" aria-hidden="true" data-map-lon="">
        {CITIES[0].lon}
      </p>
      {CITIES.map((c, i) => (
        <MapMarker key={c.id} city={c} index={i} active={i === 0} />
      ))}
      <MapReadout />
      <MapAim />
    </div>
  );
}
