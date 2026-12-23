import { CITIES } from "../../data/cities";

/**
 * The network as a geodesic globe (after Figma 3601:104), drawn and turned by effects/locations/globe.ts: the five
 * cities are nodes on it, each with a small label; the selected one turns to the front, where its node fills and its
 * label opens, lime, with its coordinates. The nodes pick a city for the pointer only: the list beside it does the same
 * for the keyboard and screen readers.
 */
export function Globe() {
  return (
    <div className="loc__stage-globe" data-glyph-skip="">
      <div className="globe" data-globe="" aria-hidden="true">
        <canvas className="globe__art"></canvas>
        {CITIES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            tabIndex={-1}
            className="globe__pin"
            data-city={i}
          >
            <i className="globe__node"></i>
            <span className="globe__tag">
              <span>{c.code}</span>
              <span>{c.name}</span>
            </span>
            <span className="globe__label">
              {c.name}
              <span className="globe__dms">
                <span>{c.dms[0]}</span>
                <span>{c.dms[1]}</span>
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
