import type { CSSProperties } from "react";
import { cx } from "@/lib/utils/cx";
import type { City } from "../../data/cities";

/** A city on the map: a lime square and its name; the selected one is ringed. Picks the city on click. */
export function MapMarker({ city, index, active }: { city: City; index: number; active: boolean }) {
  return (
    <button
      type="button"
      className={cx("loc__marker", `loc__marker--${city.label}`, active && "is-active")}
      style={{ "--x": city.x, "--y": city.y } as CSSProperties}
      data-city={index}
      aria-pressed={active}
      aria-label={`Show ${city.name}`}
    >
      <span className="loc__dot" aria-hidden="true"></span>
      <span className="loc__name" aria-hidden="true">
        {city.name}
      </span>
    </button>
  );
}
