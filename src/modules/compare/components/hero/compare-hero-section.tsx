import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { img } from "@/lib/utils/asset";
import { SplitHeading } from "@/components/ui/split-heading";
import { HERO, HERO_STATS } from "../../data/hero";
import { HeroBand } from "./hero-band";

/** 01 · Compare: the headline, the glyph band, then three figures; a cream notch leads into the chart below. */
export function CompareHeroSection() {
  return (
    <section className="inner-section cp-hero" aria-labelledby="compare-title">
      <SplitHead
        lead={
          <>
            <Eyebrow label={HERO.eyebrow} bracket="lime" />
            <p className="split-head__text">{HERO.text}</p>
          </>
        }
      >
        <SplitHeading as="h1" id="compare-title" className="split-display cp-hero__title" indent>
          Ultra Compared <span className="split-dim">to other Sandbox</span>
        </SplitHeading>
      </SplitHead>
      <HeroBand />
      <div className="cp-stats">
        <div className="cp-stats__lead"></div>
        <dl className="cp-stats__list">
          {HERO_STATS.map((s) => (
            <div className="cp-stat" key={s.label}>
              <dt className="cp-stat__label">
                <img src={img("home/node-dark.svg")} alt="" width={25.32} height={25.32} />
                <span>{s.label}</span>
              </dt>
              <dd className="cp-stat__body">
                <span className="cp-stat__figure">{s.figure}</span>
                <span className="cp-stat__text">{s.text}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Notch src="notch-problem.svg" position="bl" />
    </section>
  );
}
