import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { REGIONS_COPY, type Region } from "../../data/regions";
import { RegionMap } from "./region-map";

/** A region: its map, its name, its cities with their codes, and the way to deploy there. */
export function RegionCard({ region }: { region: Region }) {
  return (
    <article className="co-region" aria-labelledby={`region-${region.id}`}>
      <div className="co-region__main">
        <RegionMap region={region} />
        <h3 className="co-region__name" id={`region-${region.id}`}>
          {region.name}
        </h3>
        <ul className="co-region__cities">
          {region.cities.map((c) => (
            <li key={c.code}>
              <span>{c.name}</span>
              <span className="co-region__code">{c.code}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* the label scrambles on hover, like the site's buttons (lib/motion/scramble.ts) */}
      <a className="co-region__deploy" href={route(REGIONS_COPY.deploy.href)} data-scramble-hover="">
        <span data-scramble-hover-text="">{REGIONS_COPY.deploy.label}</span>
        <img src={img("icon-arrow-right-dark.svg")} alt="" width={16} height={16} />
      </a>
    </article>
  );
}
