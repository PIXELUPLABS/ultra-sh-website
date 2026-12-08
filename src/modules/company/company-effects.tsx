"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initIsoArt } from "@/lib/effects/iso-art";

/** The company page's behaviour: the shared inner-page chrome and the values' animated illustrations. */
export function CompanyEffects() {
  useEffect(() => initInnerPage(initIsoArt), []);
  return null;
}
