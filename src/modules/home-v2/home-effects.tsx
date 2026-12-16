"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initGlyphHover } from "@/lib/effects/glyph-hover";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initInstallBox } from "@/modules/home/effects/install-box";
import { initProofTitles } from "@/modules/home/effects/proof-titles";
import { initFeatureTabs, initHeroIntro, initNotchSlide, initPriceBars } from "./effects";

/** The home page's behaviour: the shared page start-up (headlines rise, paragraphs fill, labels decode), the hero's
    intro, the install box, the proofs' titles, the benchmark, the feature list and the price bars. */
export function HomeEffects() {
  useEffect(() => initInnerPage(initHeroIntro, initInstallBox, initProofTitles, initBenchmarkCharts, initGlyphHover, initFeatureTabs, initPriceBars, initNotchSlide), []);
  return null;
}
