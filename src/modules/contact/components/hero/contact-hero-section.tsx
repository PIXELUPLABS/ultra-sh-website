import { SplitHeading } from "@/components/ui/split-heading";
import { SectionHead } from "@/modules/home-v2/components/section-head";
import { HERO_COPY } from "../../data/contact-form";
import { ContactForm } from "../form/contact-form";
import { ContactAside } from "./contact-aside";
import { HeroArt } from "./hero-art";

/** 01 · Contact: the head as the home and pricing pages' (headline | text, the home hero's glyph pattern in the
    headline's corner), then the three-step form with a note for existing customers. */
export function ContactHeroSection() {
  return (
    <section className="hv-section c-hero" aria-labelledby="contact-title">
      <SectionHead
        className="hv-head--tall ct-head"
        art={<HeroArt />}
        title={
          <SplitHeading as="h1" id="contact-title" className="split-display hv-title" indent>
            Talk to a person,
            <br />
            <span className="split-dim">not a bot</span>
          </SplitHeading>
        }
        text={HERO_COPY.text}
      />
      <div className="c-hero__body">
        <div className="c-hero__side">
          <ContactAside />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
