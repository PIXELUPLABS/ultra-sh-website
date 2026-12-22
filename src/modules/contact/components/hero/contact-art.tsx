import { GlyphField } from "@/components/ui/glyph-field";
import { img } from "@/lib/utils/asset";

/** The hero's glyph pattern (Figma 3600:82), running off the top of the headline's column and fading out towards its
    left and its bottom: the picture until the live field starts (lib/glyph-field), which answers the cursor. */
export function ContactArt() {
  return (
    <div className="ct-art" data-glyph-host="" aria-hidden="true">
      <img src={img("contact-hero-pattern.webp")} alt="" width={662} height={285} fetchPriority="high" />
      <GlyphField cell={1.38} exactCell color="#D0EF0E" hidden />
      <span className="ct-art__fade"></span>
    </div>
  );
}
