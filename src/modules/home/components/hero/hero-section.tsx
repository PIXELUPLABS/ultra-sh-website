import { BleedImage } from "@/components/ui/bleed-image";
import { GlyphField } from "@/components/ui/glyph-field";
import { GridLine, GridNode } from "@/components/ui/grid-line";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { route } from "@/lib/utils/route";
import { HERO, PROOFS } from "../../data/hero";
import { InstallBox } from "./install-box";

/** 01 · The headline, install command and calls to action over a live glyph field, then three proofs. */
export function HeroSection() {
  return (
    <section className="hp-hero" id="hero" aria-labelledby="hero-title">
      <div className="hp-hero__pattern" data-glyph-host="" aria-hidden="true">
        {/* the fallback without WebGL2 */}
        <img
          src={img("home/hero-pattern.webp")}
          srcSet={`${img("home/hero-pattern-800.webp")} 800w, ${img("home/hero-pattern.webp")} 2086w`}
          sizes="(max-width: 900px) 100vw, 72.4vw"
          alt=""
          width={1043}
          height={538}
          fetchPriority="high"
        />
        {/* glyph cells: 1.1rem on desktop, 1.6rem on tablets and phones */}
        <GlyphField cell={1.1} cellTablet={1.6} cellPhone={1.6} outline color="#D0EF0E" hidden />
      </div>
      <div className="hp-hero__glow" aria-hidden="true">
        <span className="rot">
          <BleedImage src={img("hero-glow.svg")} inset="-3.31% -14.42%" />
        </span>
      </div>
      <span className="hp-hero__strip" aria-hidden="true"></span>
      {/* the top-left panel beside the headline (Figma 2936:1578): the glyph pattern on its side under a lime
          glow, fading out towards the top */}
      <div className="hp-hero__side" data-glyph-host="" aria-hidden="true">
        <span className="hp-hero__side-glow">
          <BleedImage src={img("home/hero-side-glow.svg")} inset="-12.45% -2.82%" />
        </span>
        <div className="hp-hero__side-pattern">
          <img
            src={img("home/hero-side-pattern.webp")}
            srcSet={`${img("home/hero-side-pattern-800.webp")} 807w, ${img("home/hero-side-pattern.webp")} 1614w`}
            sizes="56vw"
            alt=""
            width={807}
            height={407}
          />
        </div>
        {/* live: upright, over the whole panel (turning the canvas would lay its glyphs and labels on their side),
            in the same 1.1rem cells as the field below */}
        <GlyphField cell={1.1} color="#D0EF0E" hidden />
        <span className="hp-hero__side-fade hp-hero__side-fade--low"></span>
        <span className="hp-hero__side-fade hp-hero__side-fade--top"></span>
      </div>
      <GridLine axis="h" style={{ top: "54.2rem" }} />
      <GridLine axis="v" style={{ left: "2.4rem", top: "-0.2rem", height: "118.9rem" }} />
      <GridLine axis="v" style={{ left: "141.6rem", top: "-0.2rem", height: "104rem" }} />
      {/* --lead-d and --col-d move the column rules on the home page (/, styles/scale-modes.css); 0 elsewhere */}
      <GridLine axis="v" style={{ left: "calc(106.8rem - var(--col-d, 0rem))", top: "54.6rem", height: "15.8rem" }} />
      <GridLine axis="v" style={{ left: "calc(37.1rem + var(--lead-d, 0rem) + 1px)", top: "-0.2rem", height: "108.6rem" }} />
      <GridNode left="calc(106.5rem - var(--col-d, 0rem))" top="53.9rem" />
      {/* the "$0.0151 an hour" card's corners: centred on its rules (the previous card's right edge and this
          card's top edge; its own right and bottom edges) */}
      <GridNode left="calc(71.6rem - 2 * var(--col-d, 0rem))" top="98.4rem" />
      <GridNode left="calc(106.4rem - var(--col-d, 0rem))" top="118.3rem" />

      <div className="hp-hero__top">
        <div className="hp-hero__head">
          <SplitHeading as="h1" id="hero-title" className="hp-hero__title" indent>
            Give every agent
            <br />
            the fastest computer
          </SplitHeading>
          <div className="hp-hero__start">
            <InstallBox />
            <div className="hp-hero__ctas">
              <ScrambleButton variant="lime" href={route(HERO.primary.href)} label={HERO.primary.label} className="hp-hero__btn" />
              <ScrambleButton variant="light" href={route(HERO.secondary.href)} label={HERO.secondary.label} className="hp-hero__btn hp-hero__btn--outline" />
            </div>
            <p className="hp-hero__note">{HERO.note}</p>
          </div>
        </div>
        <p className="hp-hero__intro">{HERO.intro}</p>
      </div>

      <div className="hp-hero__mid">
        <div className="hp-hero__trust">
          <p className="hp-mono-lines">
            {HERO.trust.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <img src={img("icon-layers.svg")} alt="" width={39.4885} height={44.1342} />
        </div>
        <p className="hp-hero__status" aria-hidden="true">
          {HERO.status.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
      </div>

      <ul className="hp-proofs">
        <li className="hp-proof hp-proof--empty" aria-hidden="true"></li>
        {PROOFS.map((p) => (
          <li className="hp-proof" key={p.title}>
            <img className="hp-proof__icon" src={img("home/node-dark.svg")} alt="" width={25.32} height={25.32} />
            <p className="hp-proof__title" data-proof-title="">{p.title}</p>
            <p className="hp-proof__text">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
