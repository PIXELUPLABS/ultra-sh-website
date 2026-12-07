import { CtaOverlays } from "@/components/sections/cta/cta-overlays";
import { img } from "@/lib/utils/asset";
import { HERO } from "../../data/hero";

/**
 * The band under the company headline: the CTA's glyph artwork, drawn 1.34× larger and faded in from the
 * left, with the trust line and the layers mark at its bottom left.
 */
export function GlyphBand() {
  return (
    <div className="co-band">
      <div className="co-band__art" aria-hidden="true">
        <div className="cta__layer cta__dim"></div>
        <div className="cta__layer">
          <img className="cta__img3" src={img("cta-bg-3.webp")} alt="" />
        </div>
        <div className="cta__layer">
          <img className="co-band__img-b" src={img("cta-bg-contact.webp")} alt="" />
        </div>
        <CtaOverlays />
      </div>
      <span className="co-band__fade" aria-hidden="true"></span>
      <div className="co-band__trust">
        <p className="co-band__line">
          {HERO.trust.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
        <img src={img("icon-layers.svg")} alt="" width={39.4885} height={44.1342} />
      </div>
    </div>
  );
}
