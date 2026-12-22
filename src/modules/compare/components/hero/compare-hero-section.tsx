import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { HERO, HERO_STATS } from "../../data/hero";
import { HeroArt } from "./hero-art";
import { StatIcon } from "./stat-icon";

/** 01 · Compare: the label and headline over the glyph pattern beside the intro, then three figures in the frame's
    last three columns; a cream corner leads into the chart below. */
export function CompareHeroSection() {
  return (
    <section className="hv-section cp-hero" aria-labelledby="compare-title">
      <SectionHead
        className="cp-hero__head"
        art={<HeroArt />}
        eyebrow={<Eyebrow label={HERO.eyebrow} bracket="lime" />}
        title={
          <SplitHeading as="h1" id="compare-title" className="split-display hv-title">
            Ultra Compared
            <br />
            to other Sandbox
          </SplitHeading>
        }
        text={HERO.text}
      />
      <ul className="cp-stats">
        {HERO_STATS.map((s) => (
          <li className="cp-stat" key={s.icon}>
            <StatIcon icon={s.icon} />
            <p className="cp-stat__body">
              <span className="cp-stat__figure">{s.figure}</span>
              <span className="cp-stat__text">{s.text}</span>
            </p>
          </li>
        ))}
      </ul>
      <div className="cp-notch cp-notch--bl" data-notch-slide="" aria-hidden="true">
        <Notch src="notch-problem.svg" position="bl" />
      </div>
    </section>
  );
}
