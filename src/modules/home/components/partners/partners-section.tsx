import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeader } from "@/components/ui/section-header";
import { SplitHeading } from "@/components/ui/split-heading";
import { PARTNERS } from "../../data/partners";
import { PartnerTile } from "./partner-tile";

/** 07 · Partners. */
export function PartnersSection() {
  return (
    <section className="partners" id="partners">
      <SectionHeader eyebrow={<Eyebrow label="Partners" bracket="dark" dark />} light>
        <SplitHeading className="display display--dark" indent>
          Trusted by Visionary brands <span className="dim3">worldwide.</span>
        </SplitHeading>
      </SectionHeader>

      <div className="logos" data-wave-row="">
        {/* hover glow: a lime wave field rendered per frame (effects/partners/partner-wave.ts); it must stay the
            row's first child, the tile styles count on it */}
        <canvas className="logos__wave" data-wave="" aria-hidden="true"></canvas>
        {PARTNERS.map((partner, i) => (
          <PartnerTile key={partner.name} partner={partner} last={i === PARTNERS.length - 1} />
        ))}
      </div>
    </section>
  );
}
