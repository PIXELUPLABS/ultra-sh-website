"use client";

import { useEffect } from "react";
import { initBenchmarkCharts } from "@/lib/effects/benchmark-chart";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initIsoArt } from "@/lib/effects/iso-art";
import { initInstallBox } from "./effects/install-box";

/** The home page's behaviour: the shared page start-up, the install box, the chart and the illustrations (the headline reveals are shared). */
export function HomeEffects() {
  useEffect(() => initInnerPage(initInstallBox, initBenchmarkCharts, initIsoArt), []);
  return null;
}
