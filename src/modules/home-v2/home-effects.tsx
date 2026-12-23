"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initCardWave } from "@/lib/effects/card-wave";
import { initGlyphHover } from "@/lib/effects/glyph-hover";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initInstallBox } from "@/modules/home/effects/install-box";
import { initFeatureTabs, initNotchSlide, initPriceBars, initPriceSwitch } from "./effects";

/** The home page's behaviour: the shared page start-up (headlines rise and labels decode as they scroll
    in; the text on screen as the page opens is simply there), the install box, the benchmark, the feature list, the price table's bars and its switch, the billing cards' wave. */
export function HomeEffects() {
  useEffect(() => initInnerPage(initInstallBox, initBenchmarkCharts, initGlyphHover, initFeatureTabs, initPriceBars, initPriceSwitch, initCardWave, initNotchSlide), []);
  return null;
}
