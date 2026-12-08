import type { EffectScope } from "@/lib/effects/effect-scope";

/**
 * The featured illustration leans toward the pointer: --px and --py (−1 to 1, from the picture's centre)
 * ease after it, and the parts shift by their depth (styles/sections/featured-art.css), so the nodes slide
 * a little left and right against each other. Back to rest when the pointer leaves. Mouse and pen only.
 */
export function initFeaturedArt(scope: EffectScope): void {
  if (scope.reduceMotion || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const media = document.querySelector<HTMLElement>(".b-feat__media");
  const wrap = media?.querySelector<HTMLElement>(".iso-wrap--featured");
  if (!media || !wrap) return;

  let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
  const step = () => {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    const moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.001;
    if (!moving) {
      x = tx;
      y = ty;
    }
    wrap.style.setProperty("--px", x.toFixed(4));
    wrap.style.setProperty("--py", y.toFixed(4));
    raf = moving ? requestAnimationFrame(step) : 0;
  };
  const go = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };
  scope.add(() => {
    cancelAnimationFrame(raf);
    wrap.style.removeProperty("--px");
    wrap.style.removeProperty("--py");
  });
  scope.on(media, "pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = media.getBoundingClientRect();
    tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    go();
  });
  scope.on(media, "pointerleave", () => {
    tx = ty = 0;
    go();
  });
}
