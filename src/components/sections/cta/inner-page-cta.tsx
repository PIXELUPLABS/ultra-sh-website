import type { ComponentProps } from "react";
import type { CtaSection } from "./cta-section";

/**
 * The closing call to action on every page: the Figma "07 CTA" frame (2274:1959), word for word: the
 * section's own copy and layout (two 400px rows, the headline at the foot of the art column), its artwork
 * and a "Choose your plan" button to the home page's pricing.
 */
export const INNER_PAGE_CTA: ComponentProps<typeof CtaSection> = {
  button: { label: "Choose your plan", href: "/#pricing" },
};
