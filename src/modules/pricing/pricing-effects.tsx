"use client";

import { useEffect } from "react";
import { initGlyphHover } from "@/lib/effects/glyph-hover";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initPricingFigures } from "./effects/figures";
import { initPricingHeroIntro } from "./effects/hero-intro";

/** The pricing page's behaviour: the shared inner-page chrome (live glyph band, scroll text reveals), the hero's intro, the figures' decode and morph and the balance cards' glyph glow. */
export function PricingEffects() {
  useEffect(() => initInnerPage(initPricingHeroIntro, initPricingFigures, initGlyphHover), []);
  return null;
}
