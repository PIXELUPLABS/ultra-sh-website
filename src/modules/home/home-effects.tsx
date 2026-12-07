"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initPerformanceChart } from "./effects/performance-chart";
import { initDifferenceArt } from "./effects/difference-art";
import { initHeadlineReveals } from "./effects/headline-reveals";
import { initInstallBox } from "./effects/install-box";

/** The home page's behaviour: the shared page start-up, the install box, the chart, the headline reveals and the illustrations. */
export function HomeEffects() {
  useEffect(() => initInnerPage(initInstallBox, initPerformanceChart, initHeadlineReveals, initDifferenceArt), []);
  return null;
}
