import type { EffectScope } from "@/lib/effects/effect-scope";

/**
 * The tier-1 network illustration's ports (.iso-port, the inner top of each grey port): the lime top
 * moves from port to port at random, fading out on one as it fades in on the next. It runs only once the
 * illustration is inline (lib/effects/iso-art.ts) and while it is on screen; with reduced motion the
 * image stays as drawn, the second port lit.
 */
export function initPortLights(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  let timer = 0;
  let lit = 1; // the second port, lit as drawn
  scope.add(() => window.clearTimeout(timer));

  const tick = () => {
    const wrap = document.querySelector<HTMLElement>(".iso-wrap--network.is-armed");
    const ports = wrap ? [...wrap.querySelectorAll<SVGPathElement>(".iso-port")] : [];
    if (wrap && ports.length > 1 && wrap.classList.contains("is-visible")) {
      if (!wrap.classList.contains("is-ports")) {
        // take over from the drawn state: the second port stays lit as the classes take charge
        ports[lit].classList.add("is-lit");
        wrap.classList.add("is-ports");
        scope.add(() => wrap.classList.remove("is-ports"));
      } else {
        let next = Math.floor(Math.random() * (ports.length - 1));
        if (next >= lit) next += 1; // never the same port twice running
        ports.forEach((p, i) => p.classList.toggle("is-lit", i === next));
        lit = next;
      }
    }
    timer = window.setTimeout(tick, 1100 + Math.random() * 900);
  };
  timer = window.setTimeout(tick, 1500);
}
