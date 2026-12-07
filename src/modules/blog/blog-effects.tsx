"use client";

import { useEffect } from "react";
import { initBlogPage } from "./effects/init-blog-page";

/** The blog's behaviour: started once the page is in the browser, undone on unmount. */
export function BlogEffects() {
  useEffect(() => initBlogPage(), []);
  return null;
}
