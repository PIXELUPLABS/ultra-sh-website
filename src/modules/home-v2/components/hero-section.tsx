import { Eyebrow } from "@/components/ui/eyebrow";
import { GlyphField } from "@/components/ui/glyph-field";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { InstallBox } from "@/modules/home/components/hero/install-box";
import { HERO, PROOFS } from "../data";

/** 01 · Eyebrow, headline, install command and calls to action beside the intro; the sandbox's status and six proofs below (Figma 3549:240). */
export function HeroSection() {
  return (
    <section className="hv-hero" id="hero" aria-labelledby="hero-title">
      <div className="hv-hero__top">
        <div className="hv-hero__head">
          {/* the glyph pattern under the buttons, fading out towards its top and its left */}
          <div className="hv-hero__pattern" data-glyph-host="" aria-hidden="true">
            <img src={img("home-v2/hero-pattern.webp")} alt="" width={598} height={257} fetchPriority="high" />
            <GlyphField cell={1.1} cellTablet={1.6} cellPhone={1.6} color="#D0EF0E" hidden />
            <span className="hv-hero__fade hv-hero__fade--y"></span>
            <span className="hv-hero__fade hv-hero__fade--x"></span>
          </div>
          <Eyebrow label={HERO.eyebrow} bracket="lime" />
          <div className="hv-hero__start">
            <SplitHeading as="h1" id="hero-title" className="hv-hero__title">
              {HERO.title[0]}
              <br />
              {HERO.title[1]}
            </SplitHeading>
            <div className="hv-hero__actions">
              <InstallBox />
              <div className="hv-hero__ctas">
                <ScrambleButton variant="lime" href={route(HERO.primary.href)} label={HERO.primary.label} className="hv-hero__btn" />
                <ScrambleButton variant="light" href={route(HERO.secondary.href)} label={HERO.secondary.label} className="hv-hero__btn hv-hero__btn--outline" />
              </div>
              <p className="hv-hero__note">{HERO.note}</p>
            </div>
          </div>
        </div>
        <p className="hv-hero__intro">
          {HERO.intro}
        </p>
        <span className="hv-hero__node" aria-hidden="true"></span>
      </div>
      <div className="hv-hero__low">
        <div className="hv-hero__status">
          <img src={img("home-v2/layers.svg")} alt="" width={35.46} height={38.56} />
          <p className="hv-mono-status">
            {HERO.status.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
        </div>
        <ul className="hv-proofs">
          {PROOFS.map((p) => (
            <li className="hv-proof" key={p.title}>
              {/* the icon in grey, turning neon lime while its card is hovered */}
              <span className="hv-proof__icon">
                <img src={img(`home-v2/proof-${p.icon}.svg`)} alt="" width={25.32} height={25.32} />
                <img src={img(`home-v2/proof-${p.icon}-on.svg`)} alt="" width={25.32} height={25.32} />
              </span>
              <div className="hv-proof__copy">
                <p className="hv-proof__title" data-proof-title="once">{p.title}</p>
                <p className="hv-proof__text">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
