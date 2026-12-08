"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initFleetCalculator } from "./effects/fleet-calculator";

/** The compare page's behaviour: the shared inner-page chrome, the fleet calculator and the chart's roll-out. */
export function CompareEffects() {
  useEffect(() => initInnerPage(initFleetCalculator, initBenchmarkCharts), []);
  return null;
}
