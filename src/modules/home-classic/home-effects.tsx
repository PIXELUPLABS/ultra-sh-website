"use client";

import { useEffect } from "react";
import { initHomePage } from "./effects/init-home-page";

/**
 * The home page's behaviour. The sections are static server-rendered markup; this starts their
 * interactions and scroll motion once the page is in the browser, and undoes them on unmount.
 */
export function HomeEffects() {
  useEffect(() => initHomePage(), []);
  return null;
}
