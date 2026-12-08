import type { Cleanup } from "@/lib/dom/disposer";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initContactForm } from "./form/contact-form";
import { initFieldCaret } from "./form/field-caret";
import { initLocations } from "./locations/locations";
import { initMapAim } from "./locations/map-aim";

/** The contact page's behaviour: the shared inner-page chrome, the form, the map and its aim. */
export function initContactPage(): Cleanup {
  return initInnerPage(initContactForm, initFieldCaret, initLocations, initMapAim);
}
