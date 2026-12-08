import type { Cleanup } from "@/lib/dom/disposer";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initArchiveFilter } from "./archive/archive-filter";
import { initCardArt } from "./archive/card-art";
import { initFeaturedArt } from "./featured-art";
import { initBlogHeroIntro } from "./hero-intro";

/** The blog's behaviour: the shared inner-page chrome, the hero's intro, the featured illustration, the archive cards' art and the archive's search and topics. */
export function initBlogPage(): Cleanup {
  return initInnerPage(initBlogHeroIntro, initArchiveFilter, initCardArt, initFeaturedArt);
}
