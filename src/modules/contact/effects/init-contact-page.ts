import type { Cleanup } from "@/lib/dom/disposer";
import { initGlyphHover } from "@/lib/effects/glyph-hover";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initContactForm } from "./form/contact-form";
import { initFieldCaret } from "./form/field-caret";
import { initLocations } from "./locations/locations";
import { initNetworkFacts } from "./locations/network-facts";

/** The contact page's behaviour: the shared inner-page chrome, the form, the map, the
 * city list's hover glow. */
export function initContactPage(): Cleanup {
  return initInnerPage(initContactForm, initFieldCaret, initLocations, initNetworkFacts, initGlyphHover);
}
