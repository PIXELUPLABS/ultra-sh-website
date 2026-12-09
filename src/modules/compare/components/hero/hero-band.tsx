import { preload } from "react-dom";
import { BleedImage } from "@/components/ui/bleed-image";
import { GlyphField } from "@/components/ui/glyph-field";
import { img } from "@/lib/utils/asset";
import { HERO } from "../../data/hero";

/**
 * The band under the headline: the CTA's glyph artwork (its images, shade, fade and glow), drawn wider and
 * faded in from the left. The two pictures are stretched to their boxes, as drawn, so they are backgrounds
 * rather than <img>s (preloaded: they are in the first screen). Once the page runs, a live glyph field takes
 * their place, moving like the one behind the home page's CTA, with the home hero's hover. A sandbox
 * readout sits at its top left.
 */
export function HeroBand() {
  preload(img("cta-bg-3.webp"), { as: "image", fetchPriority: "high" });
  preload(img("cta-bg-contact.webp"), { as: "image", fetchPriority: "high" });
  return (
    <div className="cp-band" aria-hidden="true">
      <div className="cp-band__art">
        <div className="cta__layer cta__dim"></div>
        <div className="cta__layer">
          <span className="cp-band__img cp-band__img-a" style={{ backgroundImage: `url(${img("cta-bg-3.webp")})` }}></span>
        </div>
        <div className="cta__layer">
          <span className="cp-band__img cp-band__img-b" style={{ backgroundImage: `url(${img("cta-bg-contact.webp")})` }}></span>
        </div>
        {/* the live glyph field, as behind the home page's CTA: over the band's visible part of the art, under
            its shade, fade and glow; the pictures above are its fallback (no WebGL2) and hide once it runs */}
        <div className="cp-band__field" data-glyph-host="">
          <GlyphField cell={1.1} cellTablet={1} cellPhone={1.6} color="#D0EF0E" />
        </div>
        <img className="cp-band__shade" src={img("cta-overlay.svg")} alt="" />
        <span className="cp-band__fade">
          <span></span>
        </span>
        <span className="cp-band__glow">
          <span className="cp-band__rot">
            <BleedImage src={img("compare/band-glow.svg")} inset="-4.53% -13.57%" />
          </span>
        </span>
      </div>
      <span className="cp-band__grad"></span>
      {/* the sandbox's readout at the band's top left, as the home hero's status: decodes in with the hero
          and morphs again when the pointer comes onto the band (effects/hero-intro.ts) */}
      <p className="cp-band__status">
        {HERO.status.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </p>
    </div>
  );
}
