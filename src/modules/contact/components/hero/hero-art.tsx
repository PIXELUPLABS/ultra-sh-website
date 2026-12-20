import { GlyphField } from "@/components/ui/glyph-field";
import { img } from "@/lib/utils/asset";

/**
 * The home hero's glyph pattern (598 × 257) in the bottom-right corner of the headline's column, fading out towards
 * its top and its left: the picture until the live field starts (lib/glyph-field), which answers the cursor as the
 * home and pricing heroes' do.
 */
export function HeroArt() {
  return (
    <div className="c-hero__pattern" data-glyph-host="" aria-hidden="true">
      <img src={img("home-v2/hero-pattern.webp")} alt="" width={598} height={257} fetchPriority="high" />
      <GlyphField cell={1.1} color="#D0EF0E" hidden />
      <span className="c-hero__fade c-hero__fade--y"></span>
      <span className="c-hero__fade c-hero__fade--x"></span>
    </div>
  );
}
