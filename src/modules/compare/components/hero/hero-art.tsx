import { GlyphField } from "@/components/ui/glyph-field";
import { img } from "@/lib/utils/asset";

/** The hero's glyph pattern (Figma 3591:377), on the frame's bottom line behind the headline, faded in from the left and
    the top: the picture until the live field starts (lib/glyph-field), which answers the cursor. */
export function HeroArt() {
  return (
    <div className="cp-art" data-glyph-host="" aria-hidden="true">
      <img src={img("compare-hero-pattern.webp")} alt="" width={499} height={156} fetchPriority="high" />
      <GlyphField cell={1.07} exactCell color="#D0EF0E" hidden />
      <span className="cp-art__fade"></span>
    </div>
  );
}
