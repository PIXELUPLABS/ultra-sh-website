import { BleedImage } from "@/components/ui/bleed-image";
import { img } from "@/lib/utils/asset";

/** Shade, fade and glow laid over the CTA's artwork (the static fallback and the live field alike). */
export function CtaOverlays() {
  return (
    <>
      <img className="cta__shade" src={img("cta-overlay.svg")} alt="" loading="lazy" />
      <span className="cta__fade">
        <span></span>
      </span>
      <span className="cta__glow">
        <span className="rot">
          <BleedImage src={img("cta-glow.svg")} inset="-4.74% -14.42%" loading="lazy" />
        </span>
      </span>
    </>
  );
}
