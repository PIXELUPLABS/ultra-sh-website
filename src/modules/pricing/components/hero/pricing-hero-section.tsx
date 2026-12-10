import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrambleButton } from "@/components/ui/scramble-button";
import { SplitHeading } from "@/components/ui/split-heading";
import { HERO } from "../../data/pricing";
import { PricingBand } from "./pricing-band";

/** 01 · Pricing: the label and intro on the left, the headline at the foot of the wide column (Figma 2728:1343),
 * then the two calls to action beside the glyph band, then a band of space. */
export function PricingHeroSection() {
  return (
    <section className="inner-section pr-hero" aria-labelledby="pricing-title">
      <SplitHead
        lead={
          <>
            <Eyebrow label={HERO.eyebrow} bracket="lime" />
            <p className="split-head__text">{HERO.text}</p>
          </>
        }
      >
        <SplitHeading as="h1" id="pricing-title" className="split-display pr-hero__title" indent>
          Every plan fee
          <br />
          <span className="split-dim">comes back as usage</span>
        </SplitHeading>
      </SplitHead>
      <div className="pr-hero__row">
        <div className="pr-hero__actions">
          <ScrambleButton variant="lime" href={HERO.primary.href} label={HERO.primary.label} className="pr-btn" />
          <ScrambleButton variant="light" href={HERO.secondary.href} label={HERO.secondary.label} className="pr-btn" />
        </div>
        <PricingBand />
      </div>
      <div className="pr-hero__tail" aria-hidden="true"></div>
    </section>
  );
}
