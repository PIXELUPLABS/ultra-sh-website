import type { EffectScope } from "@/lib/effects/effect-scope";

/**
 * The capabilities table on phones scrolls sideways under its pinned feature column: once it has scrolled,
 * the wrap gets .is-scrolled and the pinned column casts a short shade over the columns passing under it
 * (styles/responsive/phone.css), so the lime Ultra column fades under its edge instead of flickering there
 * as a sliver. At rest the shade is off and the Ultra column shows in full.
 */
export function initCapScroll(scope: EffectScope): void {
  const wrap = document.querySelector<HTMLElement>(".cp-cap__wrap");
  if (!wrap) return;
  const update = () => wrap.classList.toggle("is-scrolled", wrap.scrollLeft > 0);
  scope.on(wrap, "scroll", update, { passive: true });
  scope.add(() => wrap.classList.remove("is-scrolled"));
  update();
}
