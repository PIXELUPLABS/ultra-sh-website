import { SplitHeading } from "@/components/ui/split-heading";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { LOCATIONS_COPY } from "../../data/cities";
import { CityList } from "./city-list";
import { NetworkFacts } from "./network-facts";
import { WorldMap } from "./world-map";

/** 02 · Where we are: the head as the home and pricing pages' (headline | text), the five cities listed beside a
    world map, then the network they share. */
export function LocationsSection() {
  return (
    <section className="hv-section c-loc" id="locations" aria-labelledby="locations-title">
      <SectionHead
        className="hv-head--tall ct-head"
        title={
          <SplitHeading id="locations-title" className="split-display hv-title" indent>
            Five Cities. One Vision.
            <br />
            <span className="split-dim">A Growing Network</span>
          </SplitHeading>
        }
        text={LOCATIONS_COPY.text}
      />
      <div className="loc__stage" data-locations="">
        <CityList />
        <WorldMap />
      </div>
      <NetworkFacts />
    </section>
  );
}
