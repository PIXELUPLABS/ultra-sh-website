"use client";

import { useEffect } from "react";
import { initInnerPage } from "@/lib/effects/init-inner-page";

/** The company page's behaviour: the shared inner-page chrome (it has no effects of its own). */
export function CompanyEffects() {
  useEffect(() => initInnerPage(), []);
  return null;
}
