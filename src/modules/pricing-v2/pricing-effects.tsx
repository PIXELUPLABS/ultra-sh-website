"use client";

import { useEffect } from "react";
import { initGlyphHover } from "@/lib/effects/glyph-hover";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initNotchSlide } from "@/modules/home-v2/effects";

/** The pricing page's behaviour: the shared start-up (headlines rise, labels decode) and the plans' cream corner
    sliding in from the left, and the balance cards' glyph glow on hover, as on the home page. */
export function PricingEffects() {
  useEffect(() => initInnerPage(initNotchSlide, initGlyphHover), []);
  return null;
}
