import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { HERO, HERO_STATS } from "../../data/hero";
import { HeroBand } from "./hero-band";

/** 01 · Compare: the head as the home, pricing and contact pages' (headline | text), the glyph band, then three
    figures under the headline's column; a cream corner leads into the chart below. */
export function CompareHeroSection() {
  return (
    <section className="hv-section cp-hero" aria-labelledby="compare-title">
      <SectionHead
        className="hv-head--tall cp-head"
        title={
          <SplitHeading as="h1" id="compare-title" className="split-display hv-title" indent>
            Ultra Compared
            <br />
            <span className="split-dim">to other Sandbox</span>
          </SplitHeading>
        }
        text={HERO.text}
      />
      <HeroBand />
      <div className="cp-stats">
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
        {/* the head's text column, carried down (empty) */}
        <div className="cp-stats__side"></div>
      </div>
      <div className="cp-notch cp-notch--bl" data-notch-slide="" aria-hidden="true">
        <Notch src="notch-problem.svg" position="bl" />
      </div>
    </section>
  );
}
