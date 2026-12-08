"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initIsoArt } from "@/lib/effects/iso-art";
import { initMapCoords } from "./effects/map-coords";

/** The company page's behaviour: the shared inner-page chrome, the values' animated illustrations and the region maps' coordinates. */
export function CompanyEffects() {
  useEffect(() => initInnerPage(initIsoArt, initMapCoords), []);
  return null;
}
