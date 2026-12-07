import type { Cleanup } from "@/lib/dom/disposer";
import { initInnerPage } from "@/lib/effects/init-inner-page";
import { initArchiveFilter } from "./archive/archive-filter";

/** The blog's behaviour: the shared inner-page chrome and the archive's search and topics. */
export function initBlogPage(): Cleanup {
  return initInnerPage(initArchiveFilter);
}
