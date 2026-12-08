import type { EffectScope } from "@/lib/effects/effect-scope";
import { CITIES, inPanel } from "../../data/cities";

/**
 * Where we are: one city at a time. A row of the list or a marker on the map picks a city: its row lights
 * up, its marker is ringed, the glow and the hairlines glide to it (styles/sections/locations.css) and the
 * latitude, longitude and readout follow it.
 */
export function initLocations(scope: EffectScope): void {
  const stage = document.querySelector<HTMLElement>("[data-locations]");
  const panel = stage?.querySelector<HTMLElement>("[data-map]");
  if (!stage || !panel) return;
  const items = [...stage.querySelectorAll<HTMLButtonElement>(".loc__item")];
  const markers = [...stage.querySelectorAll<HTMLButtonElement>(".loc__marker")];
  const lat = stage.querySelector<HTMLElement>("[data-map-lat]");
  const lon = stage.querySelector<HTMLElement>("[data-map-lon]");
  const coords = stage.querySelector<HTMLElement>("[data-readout-coords]");
  const name = stage.querySelector<HTMLElement>("[data-readout-name]");

  const select = (i: number) => {
    const c = CITIES[i], p = inPanel(c);
    [items, markers].forEach((list) =>
      list.forEach((el, k) => {
        el.classList.toggle("is-active", k === i);
        el.setAttribute("aria-pressed", String(k === i));
      }),
    );
    panel.style.setProperty("--cx", p.x.toFixed(2));
    panel.style.setProperty("--cy", p.y.toFixed(2));
    if (lat) lat.textContent = c.lat;
    if (lon) lon.textContent = c.lon;
    if (coords) coords.textContent = `${c.lat} · ${c.lon}`;
    if (name) name.textContent = `${c.name} · ${c.code}`;
  };

  [...items, ...markers].forEach((el) => scope.on(el, "click", () => select(Number(el.dataset.city))));
  scope.add(() => select(0));
}
