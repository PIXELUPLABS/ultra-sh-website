import { GlyphField } from "@/components/ui/glyph-field";
import { img } from "@/lib/utils/asset";

/**
 * The glyph pattern in the hero's top right, faded out to the left and toward the bottom. Once the page runs
 * a live glyph field (the picture's colour, cell and stepped outline; idle motion) takes the picture's
 * place, with the home hero's hover (heat, crosshair, ripples); the picture is its fallback without WebGL2.
 */
export function HeroArt() {
  return (
    <div className="c-hero__art" aria-hidden="true">
      {/* the first big image on screen: fetched ahead of the rest */}
      <img src={img("contact-hero-pattern.webp")} alt="" width={1324} height={570} fetchPriority="high" />
      <div className="c-hero__live" data-glyph-host="">
        <GlyphField cell={1.375} cellTablet={1.2} cellPhone={1} exactCell outline color="#C6FF00" />
      </div>
      <span className="c-hero__fade c-hero__fade--x"></span>
      <span className="c-hero__fade c-hero__fade--y"></span>
    </div>
  );
}
