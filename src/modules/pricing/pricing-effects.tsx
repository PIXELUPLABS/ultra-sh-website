"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initPricingFigures } from "./effects/figures";
import { initPricingHeroIntro } from "./effects/hero-intro";

/** The pricing page's behaviour: the shared inner-page chrome (live glyph band, scroll text reveals), the hero's intro and the figures' decode and morph. */
export function PricingEffects() {
  useEffect(() => initInnerPage(initPricingHeroIntro, initPricingFigures), []);
  return null;
}
