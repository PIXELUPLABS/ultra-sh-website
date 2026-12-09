import { BleedImage } from "@/components/ui/bleed-image";
import { GlyphField } from "@/components/ui/glyph-field";
import { GridLine, GridNode } from "@/components/ui/grid-line";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { img } from "@/lib/utils/asset";
import { HERO_REGIONS } from "../../data/hero";
import { HeroInfo } from "./hero-info";

/** 01 · The ULTRA.SH wordmark over a live glyph field, the coordinates tour and the plan CTA. */
export function HeroSection() {
  const [lat, lon] = HERO_REGIONS[0];
  return (
    <section className="hero" data-hero="">
      <GridLine axis="h" style={{ top: "20.9rem" }} />
      <GridLine axis="v" style={{ left: "22.3rem", top: "21rem", bottom: 0 }} />
      <GridLine axis="v" style={{ left: "106.8rem", top: 0, bottom: 0 }} />
      <GridLine axis="v" style={{ left: "2.4rem", top: 0, bottom: 0 }} />
      <GridLine axis="v" style={{ left: "141.6rem", top: 0, bottom: 0 }} />

      <div className="hero__pattern" data-hero-pattern="" data-glyph-host="">
        {/* the fallback without WebGL2 */}
        <img src={img("hero-pattern.webp")} alt="" width={1067} height={538} />
        {/* glyph cells: 1.1rem on desktop, 1.6rem on tablets and phones */}
        <GlyphField cell={1.1} cellTablet={1.6} cellPhone={1.6} outline color="#D0EF0E" hidden />
      </div>
      <div className="hero__glow" aria-hidden="true">
        <span className="rot">
          <BleedImage src={img("hero-glow.svg")} inset="-3.31% -14.42%" />
        </span>
      </div>
      <img className="hero__bar" src={img("hero-bar.svg")} alt="" width={137} height={254} data-hero-bar="" />

      <h1 className="hero__mark">
        <span className="mask">
          <img src={img("ultra-wordmark.svg")} alt="Ultra.sh" width={1020} height={146} data-hero-mark="" />
        </span>
      </h1>
      <div className="hero__coords" aria-hidden="true">
        <p>{lat}</p>
        <p>{lon}</p>
      </div>
      <GridNode left="106.5rem" top="20.6rem" />

      <ScrambleButton variant="light" href="#calculator" label="Choose your plan" className="hero__cta" reveal />

      <HeroInfo />
    </section>
  );
}
