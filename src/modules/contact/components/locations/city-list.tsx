import { cx } from "@/lib/utils/cx";
import { CITIES } from "../../data/cities";

/**
 * The five cities beside the map, one row each: its code and country, then its name. Picks the city. The
 * hovered row shows the home page's pricing-plan glow, a faint glyph field around the cursor
 * (lib/effects/glyph-hover.ts).
 */
export function CityList() {
  return (
    <ul className="loc__list" aria-label="Locations" data-glyph-hover="#ffffff">
      {CITIES.map((c, i) => (
        <li key={c.id}>
          <button type="button" className={cx("loc__item", i === 0 && "is-active")} data-city={i} aria-pressed={i === 0}>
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
  );
}
