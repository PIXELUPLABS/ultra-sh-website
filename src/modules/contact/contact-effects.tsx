"use client";

import { useEffect } from "react";
import { initContactPage } from "./effects/init-contact-page";

/** The contact page's behaviour: started once the page is in the browser, undone on unmount. */
export function ContactEffects() {
  useEffect(() => initContactPage(), []);
  return null;
}
