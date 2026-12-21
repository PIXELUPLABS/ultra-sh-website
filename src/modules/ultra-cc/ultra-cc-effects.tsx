"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initNotchSlide } from "@/modules/home-v2/effects";

/** The Ultra.cc page's behaviour: the shared start-up (headlines rise, labels decode) and the HDD plans' cream corner
    sliding in from the left, as on the pricing page. */
export function UltraCcEffects() {
  useEffect(() => initInnerPage(initNotchSlide), []);
  return null;
}
