import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notch } from "@/components/ui/notch";
import { SplitHeading } from "@/components/ui/split-heading";
import { HERO } from "../../data/hero";
import { GlyphBand } from "./glyph-band";

/** 01 · Company: the headline, then the glyph band; a cream notch leads into the team below. */
export function CompanyHeroSection() {
  return (
    <section className="inner-section co-hero" aria-labelledby="company-title">
      <SplitHead
        lead={
          <>
            <Eyebrow label={HERO.eyebrow} bracket="lime" />
            <p className="split-head__text">{HERO.text}</p>
          </>
        }
      >
        <SplitHeading as="h1" id="company-title" className="split-display split-display--long co-hero__title" indent>
          High-performance servers <span className="split-dim">at lesser price</span>
        </SplitHeading>
      </SplitHead>
      <GlyphBand />
      <Notch src="notch-problem.svg" position="bl" />
    </section>
  );
}
