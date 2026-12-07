import type { ComponentProps } from "react";
import type { CtaSection } from "./cta-section";

/** The closing call to action on the inner pages (contact, blog): Figma copy; the home page's artwork but one layer. */
export const INNER_PAGE_CTA: ComponentProps<typeof CtaSection> = {
  eyebrow: "Get started",
  eyebrowPlain: true,
  text: "Start on Starter for $0 a month. Top up from $5 and pay per second.",
  title: (
    <>
      Dedicated Sandbox
      <br />
      <span className="cta__dim">for Every AI Agent</span>
    </>
  ),
  titleIndent: true,
  button: { label: "Connect a sandbox", href: "/#calculator" },
  layout: "wide",
  art: [{}, { src: "cta-bg-3.webp", className: "cta__img3" }, { src: "cta-bg-contact.webp", className: "cta__img2" }],
};
