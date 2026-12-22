"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initProofTitles } from "@/modules/home/effects/proof-titles";
import { initNotchSlide } from "@/modules/home-v2/effects";

/** The Ultra.cc page's behaviour: the shared start-up (headlines rise, labels decode), the hero cards' titles
    (decoding in, then again on hover, as on the home page) and the plans' cream corner
    sliding in from the left, as on the pricing page. */
export function UltraCcEffects() {
  useEffect(() => initInnerPage(initProofTitles, initNotchSlide), []);
  return null;
}
