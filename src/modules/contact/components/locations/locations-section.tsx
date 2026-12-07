import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { CITIES, LOCATIONS_COPY } from "../../data/cities";
import { SplitHead } from "../split-head";
import { CityCard } from "./city-card";
import { MapControls } from "./map-controls";
import { MapPager } from "./map-pager";
import { MapReadout } from "./map-readout";
import { WorldMap } from "./world-map";

/** 02 · Where we are: the five cities on a world map, one card at a time. */
export function LocationsSection() {
  return (
    <section className="c-section c-loc" id="locations" aria-labelledby="locations-title">
      <SplitHead
        lead={
          <>
            <Eyebrow label={LOCATIONS_COPY.eyebrow} bracket="lime" />
            <p className="c-head__text">{LOCATIONS_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="locations-title" className="c-display c-loc__title" indent>
          Five Cities. One Vision. <span className="c-dim c-dim--grey">A Growing Network.</span>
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
        <div className="loc__cards">
          {CITIES.map((c, i) => (
            <CityCard key={c.id} city={c} index={i} active={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
