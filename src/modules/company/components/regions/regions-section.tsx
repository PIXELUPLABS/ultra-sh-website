import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { route } from "@/lib/utils/route";
import { REGIONS, REGIONS_COPY } from "../../data/regions";
import { RegionCard } from "./region-card";

/** 04 · Locations (cream): a note and the comparison link beside the three regions. */
export function RegionsSection() {
  return (
    <section className="inner-section co-regions" id="regions" aria-labelledby="regions-title">
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={REGIONS_COPY.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{REGIONS_COPY.text}</p>
          </>
        }
      >
        <SplitHeading id="regions-title" className="split-display co-title" indent>
          Spread across Five cities, <span className="split-dim">in three regions.</span>
        </SplitHeading>
      </SplitHead>
      <div className="co-regions__body">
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
