"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initCompareHeroIntro } from "./effects/hero-intro";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initFleetCalculator } from "./effects/fleet-calculator";
import { initHeroFigures } from "./effects/hero-figures";
import { initCapScroll } from "./effects/cap-scroll";
import { initNotchSlide } from "@/modules/home-v2/effects";

/** The compare page's behaviour: the shared inner-page chrome, the fleet calculator, the chart's roll-out, the hero figures decoding in, the capabilities table's pinned column on phones and the cream corners sliding in. */
export function CompareEffects() {
  useEffect(() => initInnerPage(initCompareHeroIntro, initFleetCalculator, initBenchmarkCharts, initHeroFigures, initCapScroll, initNotchSlide), []);
  return null;
}
