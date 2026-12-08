import { CITIES, LOCATIONS_COPY } from "../../data/cities";

/** The selected city's coordinates and code at the map's bottom left; the network's legend at its right. */
export function MapReadout() {
  const c = CITIES[0];
  return (
    <>
      <p className="loc__readout" data-map-readout="">
        <span data-readout-coords="">
          {c.lat} · {c.lon}
        </span>
        <span data-readout-name="">
          {c.name} · {c.code}
        </span>
      </p>
      <p className="loc__legend">
        <i aria-hidden="true"></i>
        {LOCATIONS_COPY.legend}
      </p>
    </>
  );
}
