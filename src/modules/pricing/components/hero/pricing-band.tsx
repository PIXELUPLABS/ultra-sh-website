import { BleedImage } from "@/components/ui/bleed-image";
import { GlyphField } from "@/components/ui/glyph-field";
import { img } from "@/lib/utils/asset";

/**
 * The glyph band beside the calls to action: the CTA's glyph artwork in a 659.5 × 494 frame (as drawn),
 * its shade, fade and glow, under a gradient from the row's left edge. Once the page runs, a live glyph field
 * takes the pictures' place, moving like the other heroes' with their hover.
 */
export function PricingBand() {
  return (
    <div className="pr-band" aria-hidden="true">
      <div className="pr-band__art">
        <div className="cta__layer cta__dim"></div>
        <div className="cta__layer">
          <span className="pr-band__img pr-band__img-a" style={{ backgroundImage: `url(${img("cta-bg-3.webp")})` }}></span>
        </div>
        <div className="cta__layer">
          <span className="pr-band__img pr-band__img-b" style={{ backgroundImage: `url(${img("cta-bg-1.webp")})` }}></span>
        </div>
        <div className="pr-band__field" data-glyph-host="">
          <GlyphField cell={1.1} cellTablet={1} cellPhone={1.4} color="#D8E808" />
        </div>
        <img className="pr-band__shade" src={img("cta-overlay.svg")} alt="" />
        <span className="pr-band__fade">
          <span></span>
        </span>
        <span className="pr-band__glow">
          <span className="pr-band__rot">
            <BleedImage src={img("compare/band-glow.svg")} inset="-4.74% -14.42%" />
          </span>
        </span>
      </div>
      <span className="pr-band__grad"></span>
    </div>
  );
}
