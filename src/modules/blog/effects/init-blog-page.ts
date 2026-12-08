import type { Cleanup } from "@/lib/dom/disposer";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initIsoArt } from "@/lib/effects/iso-art";
import { initArchiveFilter } from "./archive/archive-filter";
import { initCardArt } from "./archive/card-art";

/** The blog's behaviour: the shared inner-page chrome, the featured illustration and the archive's search and topics. */
export function initBlogPage(): Cleanup {
  return initInnerPage(initArchiveFilter, initCardArt, initIsoArt);
}
