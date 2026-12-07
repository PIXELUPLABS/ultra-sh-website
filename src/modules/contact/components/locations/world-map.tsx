import type { CSSProperties } from "react";
import { img } from "@/lib/utils/asset";
import { CITIES } from "../../data/cities";
import { MapMarker } from "./map-marker";

const first = CITIES[0];

/**
 * The dotted world map with the five cities. Markers sit at their map coordinates (CSS turns them into
 * percentages of the frame, or of its cropped part below 900px); zooming scales the map about the selected
 * city. The lime readout beside it gives the selected city's latitude.
 */
export function WorldMap() {
  return (
    <div className="loc__canvas" style={{ "--ay": first.y } as CSSProperties} data-map="">
      <div className="loc__zoom" style={{ "--ox": first.x, "--oy": first.y } as CSSProperties} data-map-zoom="">
        <img className="loc__dots" src={img("contact-world-map.svg")} alt="" width={1392} height={640} loading="lazy" />
        {CITIES.map((c, i) => (
          <MapMarker key={c.id} city={c} index={i} active={i === 0} />
        ))}
      </div>
      <p className="loc__lat" aria-hidden="true" data-map-lat="">
        {first.lat}
      </p>
    </div>
  );
}
