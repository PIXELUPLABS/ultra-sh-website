"use client";

import { useEffect } from "react";
import { initGlyphHover } from "@/lib/effects/glyph-hover";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initE2bFigures } from "./effects/figures";
import { initE2bHeroIntro } from "./effects/hero-intro";
import { initRunBars } from "./effects/run-bars";

/** The page's behaviour: the shared inner-page chrome (live glyph patterns, scroll text reveals), the hero's intro, the figures' decode and morph, the benchmark bars and the cards' glyph glow. */
export function CompareE2bEffects() {
  useEffect(() => initInnerPage(initE2bHeroIntro, initE2bFigures, initRunBars, initGlyphHover), []);
  return null;
}
