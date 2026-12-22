import type { EffectScope } from "@/lib/effects/effect-scope";
import { CITIES } from "../../data/cities";

/**
 * Where we are: one city at a time. A row of the list or a node on the globe picks it (the pointer coming onto a node
 * is enough): its row is framed and the others dim with their distance from it, its node fills and its label opens
 * (styles/sections/locations.css), and the coordinates under the list follow.
 */
export function initLocations(scope: EffectScope): void {
  const stage = document.querySelector<HTMLElement>("[data-locations]");
  if (!stage) return;
  const items = [...stage.querySelectorAll<HTMLButtonElement>(".loc__item")];
  const pins = [...stage.querySelectorAll<HTMLButtonElement>(".globe__pin")];
  const coords = stage.querySelector<HTMLElement>("[data-coords]");
  let current = 0;

  const select = (i: number) => {
    if (i === current) return;
    current = i;
    items.forEach((el, k) => {
      el.classList.toggle("is-active", k === i);
      el.setAttribute("aria-pressed", String(k === i));
      el.dataset.far = String(Math.abs(k - i));
    });
    pins.forEach((el, k) => el.classList.toggle("is-active", k === i));
    if (coords) coords.textContent = `${CITIES[i].lat} · ${CITIES[i].lon}`;
  };

  [...items, ...pins].forEach((el) => scope.on(el, "click", () => select(Number(el.dataset.city))));
  pins.forEach((el) =>
    scope.on(el, "pointerenter", (e) => {
      if (e.pointerType !== "touch") select(Number(el.dataset.city));
    }),
  );
  scope.add(() => select(0));
}
