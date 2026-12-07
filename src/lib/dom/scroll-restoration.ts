import type { EffectScope } from "@/lib/effects/effect-scope";

/**
 * A refresh starts at the top: the browser would otherwise restore the old scroll position, mid-way
 * through the scroll animations. A #link still lands on its section.
 */
export function startAtTop(scope: EffectScope): void {
  if ("scrollRestoration" in history) {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    scope.add(() => {
      history.scrollRestoration = previous;
    });
  }
  if (!location.hash) window.scrollTo(0, 0);
  scope.on(window, "pagehide", () => {
    if (!location.hash) window.scrollTo(0, 0);
  });
}
