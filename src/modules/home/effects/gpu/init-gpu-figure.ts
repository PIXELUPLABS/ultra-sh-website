import type { EffectScope } from "@/lib/effects/effect-scope";
import { initGpuFans } from "./gpu-fans";
import { initGpuTilt } from "./gpu-tilt";

/**
 * Section 2's GPU while on screen: its fans turn and (CSS, .is-playing) the heatsink fins light up one
 * after another and the lime heat pipes breathe, like the problem cards; and it tilts toward the cursor.
 */
export function initGpuFigure(scope: EffectScope): void {
  const fig = document.querySelector<HTMLElement>("[data-gpu]");
  if (!fig) return;

  // the figure "plays" (glow on, fans turning) while it is on screen
  let onScreen = false;
  let kick: () => void = () => {};
  scope
    .observe(
      new IntersectionObserver(
        ([en]) => {
          onScreen = en.isIntersecting;
          fig.classList.toggle("is-playing", onScreen && !scope.reduceMotion);
          if (onScreen) kick();
        },
        { threshold: 0.15 },
      ),
    )
    .observe(fig);
  scope.add(() => fig.classList.remove("is-playing"));

  initGpuTilt(scope, fig);
  kick = initGpuFans(scope, fig, () => onScreen);
}
