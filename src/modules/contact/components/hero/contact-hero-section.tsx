import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { ContactForm } from "../form/contact-form";
import { SplitHead } from "@/components/sections/split-head";
import { ContactAside } from "./contact-aside";
import { HeroArt } from "./hero-art";

/** 01 · Contact: the headline, then the three-step form with a note for existing customers. */
export function ContactHeroSection() {
  return (
    <section className="inner-section c-hero" aria-labelledby="contact-title">
      <SplitHead lead={<Eyebrow label="Contact" bracket="lime" />} art={<HeroArt />}>
        <SplitHeading as="h1" id="contact-title" className="split-display c-hero__title" indent>
          Talk to a person,
          <br />
          <span className="split-dim">not a bot.</span>
        </SplitHeading>
      </SplitHead>
      <div className="c-hero__body">
        <div className="c-hero__side">
          <ContactAside />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
