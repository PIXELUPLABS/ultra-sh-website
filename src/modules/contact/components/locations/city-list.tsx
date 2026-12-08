import { cx } from "@/lib/utils/cx";
import { CITIES } from "../../data/cities";

/**
 * The five cities beside the map, one row each: its code and country, then its name. Picks the city. A
 * lime wave rises in the hovered row, as in the home page's cards (lib/effects/card-wave.ts).
 */
export function CityList() {
  return (
    <div className="loc__list-wrap" data-wave-row="">
      <canvas className="loc__wave" data-wave="" aria-hidden="true"></canvas>
      <ul className="loc__list" aria-label="Locations">
        {CITIES.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              className={cx("loc__item", i === 0 && "is-active")}
              data-city={i}
              aria-pressed={i === 0}
              data-wave-tile=""
            >
              <span className="loc__item-top">
                <span className="loc__item-code">{c.code}</span>
                <span>{c.country}</span>
              </span>
              <span className="loc__item-name">
                <i className="loc__item-node" aria-hidden="true"></i>
                {c.name}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
