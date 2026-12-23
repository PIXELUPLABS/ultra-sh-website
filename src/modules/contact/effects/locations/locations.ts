import type { EffectScope } from "@/lib/effects/effect-scope";
import { CITIES } from "../../data/cities";
import { createGlobe } from "./globe";

/** seconds on each city, and on one the visitor picked */
const STAY = 6, STAY_PICKED = 12;

/**
 * Where we are: one city at a time. Its row is framed and the others dim with their distance from it, the coordinates
 * under the list follow, and the globe turns it to the front, where its label opens (globe.ts). The cities change by
 * themselves, in no fixed order, while the globe is on screen; a row or a node picks one, as does turning the globe to
 * it by hand, which then stays longer, and nothing changes while the pointer or the keyboard is on the list. With reduced motion only a pick changes it.
 */
export function initLocations(scope: EffectScope): void {
  const stage = document.querySelector<HTMLElement>("[data-locations]");
  const root = stage?.querySelector<HTMLElement>("[data-globe]");
  const list = stage?.querySelector<HTMLElement>(".loc__list");
  if (!stage || !root || !list) return;
  const items = [...stage.querySelectorAll<HTMLButtonElement>(".loc__item")];
  const pins = [...stage.querySelectorAll<HTMLButtonElement>(".globe__pin")];
  const coords = stage.querySelector<HTMLElement>("[data-coords]");
  let current = 0;
  let previous = -1;
  let left = STAY;
  let overList = false;

  const tick = (seconds: number) => {
    if (overList || list.querySelector(":focus-visible")) return;
    left -= seconds;
    if (left > 0) return;
    // any city but this one and the one before it
    const next = CITIES.map((_, i) => i).filter((i) => i !== current && i !== previous);
    select(next[Math.floor(Math.random() * next.length)]);
    left = STAY;
  };

  const globe = createGlobe(scope, root, {
    frame: tick,
    // turned by hand: the city brought to the front is picked; with none there, it stays as it was left for a while
    rest: (i) => {
      left = i === null ? STAY : STAY_PICKED;
      if (i === null) return;
      if (i === current) globe?.show(i);
      else select(i);
    },
  });

  const select = (i: number) => {
    if (i === current) return;
    previous = current;
    current = i;
    items.forEach((el, k) => {
      el.classList.toggle("is-active", k === i);
      el.setAttribute("aria-pressed", String(k === i));
      el.dataset.far = String(Math.abs(k - i));
    });
    if (coords) coords.textContent = `${CITIES[i].lat} · ${CITIES[i].lon}`;
    globe?.show(i);
  };

  [...items, ...pins].forEach((el) =>
    scope.on(el, "click", () => {
      // read out when picked, not each time it changes by itself
      coords?.setAttribute("aria-live", "polite");
      select(Number(el.dataset.city));
      left = STAY_PICKED;
      window.setTimeout(() => coords?.setAttribute("aria-live", "off"), 1000);
    }),
  );
  scope.on(list, "pointerenter", (e) => (overList = e.pointerType !== "touch"));
  scope.on(list, "pointerleave", () => (overList = false));
  scope.add(() => select(0));
}
