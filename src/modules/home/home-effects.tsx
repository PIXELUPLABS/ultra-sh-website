"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initIsoArt } from "@/lib/effects/iso-art";
import { initDifferenceCodes, initDifferenceStack } from "./effects/difference-stack";
import { initCardWave } from "@/lib/effects/card-wave";
import { initPriceBars } from "./effects/price-bars";
import { initHeroIntro } from "./effects/hero-intro";
import { initGlyphHover } from "@/lib/effects/glyph-hover";
import { initPlanPrices, initPricesFigure, initWhyFigures } from "./effects/glyph-hover";
import { initProofTitles } from "./effects/proof-titles";
import { initInstallBox } from "./effects/install-box";
import { initPortLights } from "./effects/port-lights";

/** The home page's behaviour: the shared page start-up, the install box, the chart, the illustrations and the stacking rows (the headline reveals are shared). */
export function HomeEffects() {
  useEffect(() => initInnerPage(initHeroIntro, initInstallBox, initProofTitles, initBenchmarkCharts, initIsoArt, initDifferenceStack, initDifferenceCodes, initGlyphHover, initPlanPrices, initPricesFigure, initWhyFigures, initCardWave, initPriceBars, initPortLights), []);
  return null;
}
