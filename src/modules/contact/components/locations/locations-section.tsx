import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { CITIES, LOCATIONS_COPY } from "../../data/cities";
import { SplitHead } from "@/components/sections/split-head";
import { CityCard } from "./city-card";
import { MapAim } from "./map-aim";
import { MapControls } from "./map-controls";
import { MapPager } from "./map-pager";
import { MapReadout } from "./map-readout";
import { WorldMap } from "./world-map";

/** 02 · Where we are: the five cities on a world map, one card at a time. */
export function LocationsSection() {
  return (
    <section className="inner-section c-loc" id="locations" aria-labelledby="locations-title">
      <SplitHead
        lead={
          <>
            <Eyebrow label={LOCATIONS_COPY.eyebrow} bracket="lime" />
            <p className="split-head__text">{LOCATIONS_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="locations-title" className="split-display c-loc__title" indent>
          Five Cities. One Vision. <span className="split-dim split-dim--grey">A Growing Network.</span>
        </SplitHeading>
      </SplitHead>
      <div className="loc__stage" data-locations="">
        <div className="loc__map">
          <WorldMap />
          <MapControls />
          <MapReadout />
        </div>
        <div className="loc__pager-col">
          <MapPager />
        </div>
        <MapAim />
        <div className="loc__cards">
          {CITIES.map((c, i) => (
            <CityCard key={c.id} city={c} index={i} active={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
