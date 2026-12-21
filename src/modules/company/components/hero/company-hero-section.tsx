import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { HERO } from "../../data/hero";
import { GlyphBand } from "./glyph-band";

/** 01 · Company: the head as the home, pricing and contact pages' (headline | text), then the glyph band; a cream
    corner leads into the team below. */
export function CompanyHeroSection() {
  return (
    <section className="hv-section co-hero" aria-labelledby="company-title">
      <SectionHead
        className="hv-head--tall co-head"
        title={
          <SplitHeading as="h1" id="company-title" className="split-display hv-title" indent>
            High-performance
            <br />
            servers <span className="split-dim">at lesser price</span>
          </SplitHeading>
        }
        text={HERO.text}
      />
      <GlyphBand />
      <div className="co-notch co-notch--bl" data-notch-slide="" aria-hidden="true">
        <Notch src="notch-problem.svg" position="bl" />
      </div>
    </section>
  );
}
