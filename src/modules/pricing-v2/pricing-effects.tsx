"use client";

import { useEffect } from "react";
import { initGlyphHover } from "@/lib/effects/glyph-hover";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initNotchSlide } from "@/modules/home-v2/effects";
import { initSizesView, initTopUp } from "./effects";

/** The pricing page's behaviour: the shared start-up (its text entrances off: [data-still-start]), the cream corners sliding in from
    the left and the balance cards' glyph glow on hover, as on the home page; the sizes' switch and the top-up control. */
export function PricingEffects() {
  useEffect(() => initInnerPage(initNotchSlide, initGlyphHover, initSizesView, initTopUp), []);
  return null;
}
