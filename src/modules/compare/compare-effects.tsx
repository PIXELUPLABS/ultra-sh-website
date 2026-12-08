"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initFleetCalculator } from "./effects/fleet-calculator";
import { initHeroFigures } from "./effects/hero-figures";

/** The compare page's behaviour: the shared inner-page chrome, the fleet calculator, the chart's roll-out and the hero figures decoding in. */
export function CompareEffects() {
  useEffect(() => initInnerPage(initFleetCalculator, initBenchmarkCharts, initHeroFigures), []);
  return null;
}
