"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initCardWave } from "@/lib/effects/card-wave";
import { initCompareHeroIntro } from "./effects/hero-intro";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initFleetCalculator } from "./effects/fleet-calculator";
import { initHeroFigures } from "./effects/hero-figures";

/** The compare page's behaviour: the shared inner-page chrome, the fleet calculator, the chart's roll-out, the hero figures decoding in and the provider cards' wave. */
export function CompareEffects() {
  useEffect(() => initInnerPage(initCompareHeroIntro, initFleetCalculator, initBenchmarkCharts, initHeroFigures, initCardWave), []);
  return null;
}
