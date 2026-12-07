import type { Cleanup } from "@/lib/dom/disposer";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initContactForm } from "./form/contact-form";
import { initLocations } from "./locations/locations";

/** The contact page's behaviour: the shared inner-page chrome, the form and the map. */
export function initContactPage(): Cleanup {
  return initInnerPage(initContactForm, initLocations);
}
