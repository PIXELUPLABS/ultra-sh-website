"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initNotchSlide } from "@/modules/home-v2/effects";

/** The pricing page's behaviour: the shared start-up (headlines rise, labels decode) and the plans' cream corner
    sliding in from the left, as on the home page. */
export function PricingEffects() {
  useEffect(() => initInnerPage(initNotchSlide), []);
  return null;
}
