"use client";

import { useLayoutEffect } from "react";
import { setRootScale, type ScaleMode } from "@/lib/dom/root-scale";

/**
 * Sets <html data-scale> while the page is mounted and puts the site's own scale back when it leaves.
 * A layout effect, so it runs before the page's effects (initInnerPage) measure anything; their resize
 * handler (setRootScale) then reads data-scale on every resize.
 */
export function ScaleModeEffect({ mode }: { mode: ScaleMode }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.scale = mode;
    setRootScale();
    return () => {
      delete root.dataset.scale;
      setRootScale();
    };
  }, [mode]);
  return null;
}
