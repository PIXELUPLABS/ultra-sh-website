import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { img } from "@/lib/utils/asset";
import { HeroArt } from "@/modules/contact/components/hero/hero-art";
import { GLANCE, HERO } from "../data/e2b";

/** 01 · Ultra vs E2B: the headline over the contact hero's live glyph pattern, then the two at a glance. */
export function HeroSection() {
  return (
    <section className="inner-section ve-hero" aria-labelledby="ve-title">
      <SplitHead lead={<Eyebrow label={HERO.eyebrow} bracket="lime" />} art={<HeroArt />}>
        <SplitHeading as="h1" id="ve-title" className="split-display ve-hero__title">
          Ultra vs <span className="split-dim">E2B.</span>
        </SplitHeading>
      </SplitHead>
      <div className="ve-glance">
        <div className="ve-glance__lead">
          <p className="ve-mono" data-glance-label="">{HERO.glanceLabel}</p>
          <p className="ve-glance__note">{HERO.glanceNote}</p>
        </div>
        {GLANCE.map((g) => (
          <div className="ve-glance__col" key={g.label} data-card="">
            <p className="ve-mono ve-icon-label">
              <img src={img("home/node-dark.svg")} alt="" width={25.32} height={25.32} />
              <span data-glance-label="">{g.label}</span>
            </p>
            <dl className="ve-glance__rows">
              <div className="ve-glance__row ve-glance__row--ours">
                <dt>Ultra</dt>
                <dd data-figure="">{g.ultra}</dd>
              </div>
              <div className="ve-glance__row">
                <dt>E2B</dt>
                <dd data-figure="">{g.e2b}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
      <Notch src="notch-problem.svg" position="bl" />
    </section>
  );
}
