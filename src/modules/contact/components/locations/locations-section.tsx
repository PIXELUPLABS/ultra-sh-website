import { SplitHeading } from "@/components/ui/split-heading";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { LOCATIONS_COPY } from "../../data/cities";
import { CityList } from "./city-list";
import { Globe } from "./globe";
import { NetworkStats } from "./network-stats";

/** 02 · Where we are (Figma 3600:152): the headline | text, then the network's figures, the globe and the five cities. */
export function LocationsSection() {
  return (
    <section className="hv-section c-loc" id="locations" aria-labelledby="locations-title">
      <SectionHead
        className="ct-head"
        title={
          <SplitHeading id="locations-title" className="split-display hv-title" indent>
            Five Cities. One Vision. <span className="split-dim">A</span>
            <br />
            <span className="split-dim">Growing Network.</span>
          </SplitHeading>
        }
        text={LOCATIONS_COPY.text}
      />
      <div className="loc__stage" data-locations="">
        <NetworkStats />
        <Globe />
        <CityList />
      </div>
    </section>
  );
}
