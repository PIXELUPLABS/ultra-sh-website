"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initGlyphHover } from "@/lib/effects/glyph-hover";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initInstallBox } from "@/modules/home/effects/install-box";
import { initFeatureTabs, initPriceBars } from "./effects";

/** The home page's behaviour: the shared page start-up, the install box, the benchmark, the feature list and the price bars. */
export function HomeEffects() {
  useEffect(() => initInnerPage(initInstallBox, initBenchmarkCharts, initGlyphHover, initFeatureTabs, initPriceBars), []);
  return null;
}
