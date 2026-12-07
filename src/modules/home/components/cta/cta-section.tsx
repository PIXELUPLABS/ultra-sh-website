import { BleedImage } from "@/components/ui/bleed-image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { GlyphField } from "@/components/ui/glyph-field";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { CtaOverlays } from "./cta-overlays";

/** 08 · Get started: the closing call to action, its black sheet sliding up off the footer. */
export function CtaSection() {
  return (
    <section className="cta" id="get-started">
      <div className="cta__grid">
        {/* static artwork: the fallback when the live field below can't run (no WebGL2) */}
        <div className="cta__bg" aria-hidden="true">
          <div className="cta__layer">
            <img className="cta__img1" src={img("cta-bg-1.webp")} alt="" loading="lazy" />
          </div>
          <div className="cta__layer cta__dim"></div>
          <div className="cta__layer">
            <img className="cta__img2" src={img("cta-bg-2.webp")} alt="" loading="lazy" />
          </div>
          <div className="cta__layer">
            <img className="cta__img3" src={img("cta-bg-3.webp")} alt="" loading="lazy" />
          </div>
          <CtaOverlays />
        </div>
        <div className="cta__top">
          <div className="cta__lead">
            <Eyebrow label="Get started" bracket="lime" />
            <p className="cta__text" data-reveal="">
              Tell us what you’re running and we’ll point you to the right plan.
            </p>
          </div>
        </div>
        <div className="cta__bottom">
          <div className="cta__action">
            <SplitHeading className="cta__title">
              Build on an<br />
              industrial-grade<br />
              cloud.
            </SplitHeading>
            <ScrambleButton variant="light" href="#calculator" label="Choose your plan" reveal />
          </div>
        </div>
      </div>
      {/* live glyph field: covers the CTA's art area and runs on through the black notch below it,
          clipped to that combined outline; the shade / fade / glow overlays travel with it */}
      <div className="cta__field" aria-hidden="true" data-glyph-host="">
        <GlyphField cell={1.1} cellTablet={1} cellPhone={1.6} color="#D8E808" interactive={false} />
        <CtaOverlays />
      </div>
      {/* the footer's top notch rides on the bottom edge of this black sheet */}
      <div className="cta__notch" aria-hidden="true">
        <span className="cta__notch-a">
          <BleedImage src={img("notch-footer-a.svg")} inset="-0.52% -0.13% -0.52% 0" loading="lazy" />
        </span>
        <span className="cta__notch-b">
          <BleedImage src={img("notch-footer-b.svg")} inset="-0.52% -0.13%" loading="lazy" />
        </span>
      </div>
    </section>
  );
}
