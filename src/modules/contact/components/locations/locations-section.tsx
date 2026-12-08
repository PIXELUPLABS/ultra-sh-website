import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { SplitHead } from "@/components/sections/split-head";
import { LOCATIONS_COPY } from "../../data/cities";
import { CityList } from "./city-list";
import { NetworkFacts } from "./network-facts";
import { WorldMap } from "./world-map";

/** 02 · Where we are: the five cities listed beside a world map, then the network they share. */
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
        <CityList />
        <WorldMap />
      </div>
      <NetworkFacts />
    </section>
  );
}
