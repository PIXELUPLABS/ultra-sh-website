import { cx } from "@/lib/utils/cx";
import { img } from "@/lib/utils/asset";
import type { Partner } from "../../data/partners";

/** A partner card: its relationship at the top, the brand below; a lime wave rises under it on hover. */
export function PartnerTile({ partner, last }: { partner: Partner; last: boolean }) {
  const { name, relationship, logo } = partner;
  return (
    <a className={cx("tile", last && "tile--last")} href="#partners" data-glow-tile="" data-scramble-hover="" data-reveal="">
      <span className="tile__top">
        <span className="tile__tag">
          <span data-scramble-text="">{relationship}</span>
        </span>
      </span>
      <span className="tile__brand">
        <img src={img(logo.src)} alt="" loading="lazy" width={logo.width} height={logo.height} />
        <span className="tile__name" data-scramble-hover-text="">
          {name}
        </span>
      </span>
    </a>
  );
}
