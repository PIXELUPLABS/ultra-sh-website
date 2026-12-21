import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { route } from "@/lib/utils/route";
import { REGIONS, REGIONS_COPY } from "../../data/regions";
import { RegionCard } from "./region-card";

/** 04 · Locations (cream): a note and the comparison link beside the three regions. */
export function RegionsSection() {
  return (
    <section className="hv-section co-light co-regions" id="regions" aria-labelledby="regions-title">
      <SectionHead
        light
        className="co-head co-head--light"
        title={
          <SplitHeading id="regions-title" className="split-display hv-title" indent>
            Spread across
            <br />
            Five cities, <span className="split-dim">in three regions</span>
          </SplitHeading>
        }
        text={REGIONS_COPY.text}
      />
      <div className="hv-row hv-row--light co-regions__body">
        <div className="co-regions__side">
          <p className="co-side-text">{REGIONS_COPY.aside}</p>
          <ScrambleButton variant="black" href={route(REGIONS_COPY.compare.href)} label={REGIONS_COPY.compare.label} className="co-btn" />
        </div>
        <div className="co-regions__cards">
          {REGIONS.map((r) => (
            <RegionCard key={r.id} region={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
