"use client";

import { useEffect } from "react";
import { initPageTransition } from "@/lib/effects/page-transition";

/** The page change between the site's pages (every page, from the root layout). */
export function PageTransition() {
  useEffect(() => initPageTransition(), []);
  return null;
}
