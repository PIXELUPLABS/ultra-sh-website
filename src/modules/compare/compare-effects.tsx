"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initFleetCalculator } from "./effects/fleet-calculator";
import { initCapScroll } from "./effects/cap-scroll";
import { initNotchSlide } from "@/modules/home-v2/effects";

/** The compare page's behaviour: the shared inner-page chrome (its text entrances off: [data-still-start]), the fleet calculator, the chart's roll-out, the capabilities table's pinned column on phones and the cream corners sliding in. */
export function CompareEffects() {
  useEffect(() => initInnerPage(initFleetCalculator, initBenchmarkCharts, initCapScroll, initNotchSlide), []);
  return null;
}
