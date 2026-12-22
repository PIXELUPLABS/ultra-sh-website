import { cx } from "@/lib/utils/cx";
import { CITIES, LOCATIONS_COPY } from "../../data/cities";
import { Stat } from "./stat";

/** Right of the globe: how many cities, the list that picks one (the further from the picked city, the dimmer), and
    the picked city's coordinates. */
export function CityList() {
  return (
    <div className="loc__cities">
      <Stat {...LOCATIONS_COPY.count} />
      <ul className="loc__list" aria-label="Locations">
        {CITIES.map((c, i) => (
          <li key={c.id}>
            <button type="button" className={cx("loc__item", i === 0 && "is-active")} data-city={i} data-far={i} aria-pressed={i === 0}>
              <span className="loc__item-name">{c.name}</span>
              <span className="loc__item-code">
                {c.code} · {c.country}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="loc__coords" data-coords="" aria-live="polite">
        {CITIES[0].lat} · {CITIES[0].lon}
      </p>
    </div>
  );
}
