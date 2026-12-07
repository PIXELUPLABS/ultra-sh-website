"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initFleetCalculator } from "./effects/fleet-calculator";

/** The compare page's behaviour: the shared inner-page chrome and the fleet calculator. */
export function CompareEffects() {
  useEffect(() => initInnerPage(initFleetCalculator), []);
  return null;
}
