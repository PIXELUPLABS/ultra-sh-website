/** The class the <head> boot script puts on <html> while the page is hidden (see root-scale.ts). */
const LOADING_CLASS = "is-loading";

let revealed: Promise<void> | null = null;

/**
 * Resolves once the page is shown (html.is-loading removed) and that first frame has painted. Work
 * the first view doesn't need, such as fetching artwork for sections further down, waits for this,
 * so it doesn't compete with the first paint.
 */
export function whenPageRevealed(): Promise<void> {
  if (!revealed) {
    revealed = new Promise<void>((resolve) => {
      const root = document.documentElement;
      // two frames: the first is the one that shows the page; once the second starts, it has been painted
      const afterPaint = () => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 0)));
      if (!root.classList.contains(LOADING_CLASS)) return afterPaint();
      const mo = new MutationObserver(() => {
        if (root.classList.contains(LOADING_CLASS)) return;
        mo.disconnect();
        afterPaint();
      });
      mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    });
  }
  return revealed;
}
