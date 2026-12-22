import { SplitHeading } from "@/components/ui/split-heading";
import { ContactForm } from "../form/contact-form";
import { ContactArt } from "./contact-art";
import { ContactAside } from "./contact-aside";

/** 01 · Contact (Figma 3600:79): the headline over the glyph pattern | a note for existing customers, then the
    three-step form. */
export function ContactHeroSection() {
  return (
    <section className="hv-section c-hero" aria-labelledby="contact-title">
      <div className="hv-head ct-head">
        <div className="hv-head__main">
          <ContactArt />
          <SplitHeading as="h1" id="contact-title" className="split-display hv-title">
            Talk to a person,
            <br />
            <span className="split-dim">not a bot.</span>
          </SplitHeading>
        </div>
        <div className="hv-head__side">
          <ContactAside />
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
